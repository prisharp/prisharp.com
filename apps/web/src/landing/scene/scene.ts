import { BRANDS, FIRST } from "../brands";
import type { Evidence } from "../evidence";
import { clamp, isCalm, mix, ramp, smooth, WIDE } from "../math";
import { link, type Program, texture, upload } from "./gl";
import {
	CODE,
	code,
	COLUMN,
	FONTS,
	type names as drawNames,
	NAMES,
	names,
	START,
} from "./lettering";
import { NOISE, noise } from "./noise";
import CODE_FRAG from "./shaders/code.frag?raw";
import DUST_FRAG from "./shaders/dust.frag?raw";
import DUST_VERT from "./shaders/dust.vert?raw";
import QUAD_VERT from "./shaders/floor-quad.vert?raw";
import FLOOR_FRAG from "./shaders/floor.frag?raw";
import PLACE_FRAG from "./shaders/glass-place.frag?raw";
import PLACE_VERT from "./shaders/glass-place.vert?raw";
import GLASS_FRAG from "./shaders/glass.frag?raw";
import LIGHT from "./shaders/light.glsl?raw";
import NAME_FRAG from "./shaders/name.frag?raw";
import SCREEN_FRAG from "./shaders/screen.frag?raw";
import SCREEN_VERT from "./shaders/screen.vert?raw";

/** How far the story goes for each screen scrolled. */
const PACE = 2.4;
/** How much of the story each piece of evidence takes, in screens. */
const STEP = 0.85;
/** How long the code takes to stop shuffling, in seconds. */
const SHUFFLE = 1.15;
const DUST = 130;
const FACING = Math.PI / 180;

type Vector = [number, number, number];
const dot = (a: Vector, b: Vector) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** Which way is right, forward and up for a camera turned and tilted so. */
function look(turn: number, tilt: number) {
	const c = Math.cos(turn);
	const s = Math.sin(turn);
	const a = Math.cos(tilt);
	const b = Math.sin(tilt);
	return {
		RT: [c, 0, s] as Vector,
		FW: [s * a, -b, -c * a] as Vector,
		UP: [s * b, a, -c * b] as Vector,
	};
}

// the light leaves the glass this way, over the floor
const OUT = [Math.cos(30 * FACING), Math.sin(30 * FACING)] as const;
// and starts to spread here, a little inside it
const SPREAD = [0.716 - OUT[0] * 0.22, -OUT[1] * 0.22] as const;

// the names not there from the start join in this order, from all over the rainbow
const LATER = (() => {
	const rest = BRANDS.map(([name]) => name).filter(
		(name) => !FIRST.includes(name),
	);
	return rest.map((_, index) => rest[(index * 7) % rest.length]);
})();
const RANK = new Map([...FIRST, ...LATER].map((name, index) => [name, index]));

/** Whether a color is light enough for dark letters on it. */
const isLight = (color: string) => {
	const n = Number.parseInt(color.slice(1), 16);
	const light = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255);
	return (light + 0.114 * (n & 255)) / 255 > 0.42;
};

type Band = {
	name: string;
	color: string;
	from: number;
	to: number;
	share: number;
};

type Parts = {
	/** The tall part of the page, and what stays on screen while it scrolls. */
	section: HTMLElement;
	stage: HTMLElement;
	canvas: HTMLCanvasElement;
	/** The words over each half of the story, and the hint to scroll. */
	opening: HTMLElement;
	proof: HTMLElement;
	hint: HTMLElement;
	/** What the second half shows, in order, with each technology's name. */
	evidence: (Evidence & { name: string })[];
	/** Called when the light moves to another one. */
	onShow: (index: number) => void;
	/** Called when this browser can't draw it. */
	onFail: () => void;
};

/**
 * Draws the prism: white light goes in, comes out in the colors of the
 * technologies, and then falls on the line of code that gives each one away.
 * Scrolling moves it along.
 */
export function startScene(parts: Parts) {
	const { section, stage, canvas, evidence } = parts;
	const calm = isCalm();
	const context = canvas.getContext("webgl2", {
		antialias: false,
		alpha: false,
		powerPreference: "high-performance",
	});
	const stopped = new AbortController();
	const { signal } = stopped;

	const strip = document.createElement("canvas");
	strip.width = 1024;
	strip.height = 1;
	const stripPen = strip.getContext("2d");
	const page = code();

	// what the graphics card holds; none while it has lost it
	let ready: ReturnType<typeof prepare> | undefined;
	let lettered: ReturnType<typeof drawNames> = names();

	function prepare(gl: WebGL2RenderingContext) {
		const programs = {
			floor: link(gl, SCREEN_VERT, LIGHT + FLOOR_FRAG),
			// the glass is kept between frames, so the light in it has to hold still
			glass: link(gl, SCREEN_VERT, `#define STILL\n${LIGHT}${GLASS_FRAG}`),
			screen: link(gl, SCREEN_VERT, SCREEN_FRAG),
			place: link(gl, PLACE_VERT, PLACE_FRAG),
			dust: link(gl, LIGHT + DUST_VERT, DUST_FRAG),
			code: link(gl, QUAD_VERT, CODE_FRAG),
			name: link(gl, QUAD_VERT, NAME_FRAG),
		};
		const textures = {
			rainbow: texture(gl),
			floor: texture(gl),
			glass: texture(gl),
			names: texture(gl, { mipmaps: true }),
			// two, as one piece of code fades out while the next fades in
			code: [texture(gl, { mipmaps: true }), texture(gl, { mipmaps: true })],
			noise: texture(gl, { mipmaps: true, repeat: true }),
		};
		gl.texImage2D(
			gl.TEXTURE_2D,
			0,
			gl.RGBA,
			NOISE,
			NOISE,
			0,
			gl.RGBA,
			gl.UNSIGNED_BYTE,
			noise(),
		);
		gl.generateMipmap(gl.TEXTURE_2D);
		gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
		const made = {
			gl,
			programs,
			textures,
			frames: { floor: gl.createFramebuffer(), glass: gl.createFramebuffer() },
			corners: gl.createBuffer(),
			/** Which evidence each code texture holds. */
			held: [-1, -1],
			/** What the kept drawings were drawn for. */
			floorSize: "",
			glassFor: "",
			glassSamples: 0,
			rainbowFor: "",
		};
		upload(gl, textures.names, lettered.canvas);
		return made;
	}

	const setUp = () => {
		ready = undefined;
		try {
			if (!context) throw new Error("No WebGL 2");
			ready = prepare(context);
		} catch (error) {
			console.warn("Prisharp's prism isn't drawn:", error);
			parts.onFail();
		}
	};

	let width = 0;
	let height = 0;
	let top = 0;
	let end = 0;
	// a slower graphics card draws fewer pixels
	let quality = 1;
	let slowFrames = 0;
	// where the story is, in screens, and where the scroll wants it
	let now: number | undefined;
	let wanted = 0;
	let opened = calm ? 1 : 0;
	const mouse = { x: 0, y: 0, toX: 0, toY: 0 };
	let clock = 20;
	let last = 0;
	let drawn = 0;
	let frame = 0;
	let visible = true;
	let settled = false;
	let shown = -1;
	const shuffledAt = evidence.map(() => -1);

	const isPhone = () => width < WIDE;
	/** Where in the story the first half ends. */
	const turning = () => (isPhone() ? 1.9 : 2.25);

	const wake = () => {
		if (!frame && visible && !document.hidden && !signal.aborted) {
			frame = requestAnimationFrame(tick);
		}
	};

	const measure = () => {
		width = stage.clientWidth;
		height = stage.clientHeight;
		end = section.offsetHeight - height;
		top = section.offsetTop;
		const density = Math.min(devicePixelRatio || 1, 1.5) * quality;
		const w = Math.round(width * density);
		const h = Math.round(height * density);
		if (canvas.width !== w || canvas.height !== h) {
			canvas.width = w;
			canvas.height = h;
			settled = false;
		}
		wake();
	};

	const read = () => {
		wanted = (clamp(scrollY - top, 0, end) / height) * PACE;
		wake();
	};

	function tick(time: number) {
		frame = 0;
		if (!height) return;
		const gap = time - (last || time - 16);
		now ??= wanted;
		const busy =
			opened < 1 ||
			Math.abs(wanted - now) > 0.0006 ||
			Math.abs(mouse.toX - mouse.x) + Math.abs(mouse.toY - mouse.y) > 0.002;
		// with nothing but the mist and the light moving, half the frames do
		if (settled && !calm && !busy && time - drawn < 30) {
			wake();
			return;
		}
		last = time;
		drawn = time;
		const passed = Math.min(60, gap);
		if (!calm) clock += Math.min(passed, 40) / 1000;
		const follow = calm ? 1 : 1 - Math.exp(-passed / 150);
		now += (wanted - now) * follow;
		if (Math.abs(wanted - now) < 0.0006) now = wanted;
		mouse.x += (mouse.toX - mouse.x) * follow * 0.5;
		mouse.y += (mouse.toY - mouse.y) * follow * 0.5;
		opened = Math.min(1, opened + passed / 2300);
		draw(now, busy);
		if (busy && gap < 200) {
			if (gap <= 24) slowFrames = Math.max(0, slowFrames - 1);
			else if (++slowFrames > 10 && quality > 0.55) {
				quality *= 0.82;
				slowFrames = 0;
				measure();
			}
		}
		if ((ready && !calm) || busy) wake();
	}

	function draw(at: number, busy: boolean) {
		const turn = turning();
		// how far the first half is, and how much of the second has taken over
		const first = clamp(at / turn) * 0.53;
		const second = ramp(at, turn, turn + 0.9);
		const place = clamp((at - turn - 0.75) / STEP, 0, evidence.length - 0.001);
		const presence = evidence.map((_, index) => {
			const comes = index ? smooth(clamp((place - index + 0.16) / 0.32)) : 1;
			const goes =
				index < evidence.length - 1
					? 1 - smooth(clamp((place - index - 0.84) / 0.32))
					: 1;
			return comes * goes;
		});

		if (ready) drawScene(ready, { busy, first, second, place, presence });

		// the words only move while the scroll does
		if (busy || !settled) {
			const lay = (element: HTMLElement, seen: number, y: number) => {
				element.style.opacity = `${seen}`;
				element.style.transform = `translate3d(0, ${y}px, 0)`;
				element.style.visibility = seen < 0.01 ? "hidden" : "visible";
			};
			const leaves = 1 - ramp(at, turn - 0.02, turn + 0.38);
			const enters = ramp(at, turn + 0.42, turn + 0.85);
			lay(parts.opening, leaves, (leaves - 1) * 36);
			lay(parts.proof, enters, (1 - enters) * 30);
			parts.hint.style.opacity = `${1 - clamp(first / 0.05)}`;
			const index = Math.round(clamp(place - 0.5, 0, evidence.length - 1));
			if (index !== shown) {
				shown = index;
				parts.onShow(index);
			}
		}
		settled = !busy;
	}

	/** How wide each color is in the light: the first few, then more, then one. */
	function rainbow(first: number, second: number, presence: number[]) {
		const phone = isPhone();
		const most = phone ? 12 : LATER.length;
		const grown = clamp((first - 0.03) / 0.5);
		const shares = new Map(FIRST.map((name) => [name, 1]));
		LATER.forEach((name, index) => {
			const joins = clamp(((grown * 1.04 - index / most) * most) / 1.3);
			shares.set(name, index < most ? smooth(joins) : 0);
		});
		if (second > 0) {
			const left = new Map(
				evidence.map(({ name }, index) => [name, presence[index]]),
			);
			for (const [name] of BRANDS) {
				shares.set(
					name,
					mix(shares.get(name) ?? 0, left.get(name) ?? 0, second),
				);
			}
		}
		const list = BRANDS.map(([name, color]) => ({
			name,
			color,
			share: shares.get(name) ?? 0,
		}));
		const drawn = list.filter(({ share }) => share > 0.001);
		const total = drawn.reduce((sum, { share }) => sum + share, 0);
		let so = 0;
		const bands = drawn.map((one): Band => {
			const from = so / total;
			so += one.share;
			return { ...one, from, to: so / total };
		});
		return {
			bands,
			total,
			key: list.map(({ share }) => share.toFixed(3)).join(),
			grown,
		};
	}

	function drawScene(
		held: ReturnType<typeof prepare>,
		{
			busy,
			first,
			second,
			place,
			presence,
		}: {
			busy: boolean;
			first: number;
			second: number;
			place: number;
			presence: number[];
		},
	) {
		const { gl, programs, textures, frames } = held;
		const phone = isPhone();
		const { bands, total, key, grown } = rainbow(first, second, presence);
		if (key !== held.rainbowFor && stripPen) {
			held.rainbowFor = key;
			// each color runs a little into the next, as light does
			const fill = stripPen.createLinearGradient(0, 0, strip.width, 0);
			for (const band of bands) {
				const edge = (band.to - band.from) * 0.24;
				fill.addColorStop(clamp(band.from + edge), band.color);
				fill.addColorStop(clamp(band.to - edge), band.color);
			}
			stripPen.fillStyle = fill;
			stripPen.fillRect(0, 0, strip.width, 1);
			gl.bindTexture(gl.TEXTURE_2D, textures.rainbow);
			gl.texImage2D(
				gl.TEXTURE_2D,
				0,
				gl.RGBA,
				gl.RGBA,
				gl.UNSIGNED_BYTE,
				strip,
			);
		}

		// one camera for the glass, the light and the names
		const turned = smooth(clamp(first / 0.5));
		const sway = (place / evidence.length - 0.5) * second;
		const away = mix(phone ? 6.2 : 6, phone ? 6.6 : 6.2, second);
		const from = phone ? mix(-44, -60, turned) : mix(2, 20, turned);
		const above = phone ? mix(36, 43, turned) : mix(33, 41, turned);
		const camera = look(
			(mix(from, phone ? 24 : 19, second) +
				sway * 7 +
				mouse.x * (phone ? 2 : 3)) *
				FACING,
			(mix(above, phone ? 50 : 43, second) + mouse.y * 2) * FACING,
		);
		const scale = mix(
			phone
				? Math.min(width * 0.235, height * 0.122)
				: Math.min(height * 0.225, width * 0.14),
			phone ? width * 0.25 : Math.min(height * 0.285, width * 0.18),
			second,
		);
		const centerX =
			mix(
				width * (phone ? 0.5 : 0.6),
				width * (phone ? -0.13 : 0.115),
				second,
			) -
			sway * scale * 0.3;
		const centerY = mix(height * 0.62, height * (phone ? 0.52 : 0.635), second);
		/** Where a point of the scene lands on the screen. */
		const project = (x: number, y: number, z: number) => {
			const seen: Vector = [
				x + camera.FW[0] * away,
				y - 0.2 + camera.FW[1] * away,
				z + camera.FW[2] * away,
			];
			const near = away / dot(seen, camera.FW);
			return [
				centerX + dot(seen, camera.RT) * near * scale,
				centerY - dot(seen, camera.UP) * near * scale,
			] as const;
		};

		// the light comes in first, then opens into its colors
		const enters = smooth(clamp(opened * 2.4));
		const opens = smooth(clamp((opened - 0.36) / 0.64));
		const angle = mix(mix(24, 29, grown), 11.5, second) * FACING;
		const spread = mix(0.01, Math.tan(angle), opens);
		const reach = phone ? 16 : 22;

		const ratio = canvas.width / width;
		/** Starts a program, with the camera and the light in the sizes it draws at. */
		const use = (
			{ program, at }: Program,
			density: number,
			w: number,
			h: number,
		) => {
			gl.useProgram(program);
			const number = (name: string, value: number) => {
				if (at[name]) gl.uniform1f(at[name], value);
			};
			if (at.R) gl.uniform2f(at.R, w, h);
			if (at.P) gl.uniform2f(at.P, centerX * density, centerY * density);
			if (at.DOUT) gl.uniform2f(at.DOUT, ...OUT);
			number("S", scale * density);
			number("CAM", away);
			number("H", spread);
			number("T", clock);
			number("NB", total);
			number("END", reach);
			number("GO", mix(-14, 1, enters));
			number("OPEN", clamp(opens * 2.2));
			for (const axis of ["RT", "UP", "FW"] as const) {
				if (at[axis]) gl.uniform3f(at[axis], ...camera[axis]);
			}
			if (at.FAN) gl.uniform1i(at.FAN, 1);
			if (at.NZ) gl.uniform1i(at.NZ, 2);
			if (at.X) gl.uniform1i(at.X, 0);
			return at;
		};
		const screen = (program: Program) =>
			use(program, ratio, canvas.width, canvas.height);
		const target = (name: "floor" | "glass", w: number, h: number) => {
			gl.bindTexture(gl.TEXTURE_2D, textures[name]);
			gl.texImage2D(
				gl.TEXTURE_2D,
				0,
				gl.RGBA,
				w,
				h,
				0,
				gl.RGBA,
				gl.UNSIGNED_BYTE,
				null,
			);
			gl.bindFramebuffer(gl.FRAMEBUFFER, frames[name]);
			gl.framebufferTexture2D(
				gl.FRAMEBUFFER,
				gl.COLOR_ATTACHMENT0,
				gl.TEXTURE_2D,
				textures[name],
				0,
			);
		};

		gl.activeTexture(gl.TEXTURE1);
		gl.bindTexture(gl.TEXTURE_2D, textures.rainbow);
		gl.activeTexture(gl.TEXTURE2);
		gl.bindTexture(gl.TEXTURE_2D, textures.noise);
		gl.activeTexture(gl.TEXTURE0);
		gl.disable(gl.BLEND);

		// 1. the floor, the light and the mist: soft, so half the size is enough
		const half = (phone ? 0.55 : 0.45) * Math.max(quality, 0.7);
		const floorW = Math.round(width * half);
		const floorH = Math.round(height * half);
		if (held.floorSize !== `${floorW}x${floorH}`) {
			held.floorSize = `${floorW}x${floorH}`;
			target("floor", floorW, floorH);
		}
		gl.bindTexture(gl.TEXTURE_2D, null);
		gl.bindFramebuffer(gl.FRAMEBUFFER, frames.floor);
		gl.viewport(0, 0, floorW, floorH);
		use(programs.floor, half, floorW, floorH);
		gl.drawArrays(gl.TRIANGLES, 0, 3);

		// 2. the glass, only inside its own frame, and only when it looks different
		const corners = [
			[0, -1.24],
			[-1.074, 0.62],
			[1.074, 0.62],
		].flatMap(([x, z]) => [-0.46, 0, 0.44].map((y) => project(x, y, z)));
		const xs = corners.map(([x]) => x * ratio);
		const ys = corners.map(([, y]) => y * ratio);
		const x0 = Math.max(0, Math.floor(Math.min(...xs)) - 2);
		const y0 = Math.max(0, Math.floor(Math.min(...ys)) - 2);
		const right = Math.min(canvas.width, Math.ceil(Math.max(...xs)) + 2);
		const bottom = Math.min(canvas.height, Math.ceil(Math.max(...ys)) + 2);
		const box = [
			x0,
			y0,
			Math.max(1, right - x0),
			Math.max(1, bottom - y0),
		] as const;
		const looks = [
			...[...box, centerX, centerY, scale, away, spread, enters, opens, reach]
				.concat(camera.FW)
				.map((value) => value.toFixed(3)),
			key,
		].join();
		const samples = busy ? 2 : 8;
		if (looks !== held.glassFor || samples > held.glassSamples) {
			held.glassFor = looks;
			held.glassSamples = samples;
			target("glass", box[2], box[3]);
			gl.bindTexture(gl.TEXTURE_2D, null);
			gl.viewport(0, 0, box[2], box[3]);
			const at = screen(programs.glass);
			gl.uniform4f(at.BX, ...box);
			gl.uniform1i(at.AA, samples);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		}

		// 3. all of it together, at full size
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		gl.viewport(0, 0, canvas.width, canvas.height);
		gl.bindTexture(gl.TEXTURE_2D, textures.floor);
		screen(programs.screen);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		gl.enable(gl.BLEND);

		/** Draws corners that lie on the floor: x, z, u, v and a color each. */
		const lie = (vertices: number[], mode: number) => {
			gl.bindBuffer(gl.ARRAY_BUFFER, held.corners);
			gl.bufferData(
				gl.ARRAY_BUFFER,
				new Float32Array(vertices),
				gl.DYNAMIC_DRAW,
			);
			gl.enableVertexAttribArray(0);
			gl.enableVertexAttribArray(1);
			gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0);
			gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16);
			gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
			gl.drawArrays(mode, 0, vertices.length / 8);
			gl.disableVertexAttribArray(0);
			gl.disableVertexAttribArray(1);
		};

		const naming = clamp(opens * 4 - 3) * (1 - ramp(second, 0, 0.35));
		if (naming > 0.01) {
			const vertices = placeNames(bands, naming, spread, project);
			if (vertices.length) {
				screen(programs.name);
				gl.bindTexture(gl.TEXTURE_2D, textures.names);
				lie(vertices, gl.TRIANGLES);
			}
		}

		const proving = ramp(second, 0.55, 1);
		if (proving > 0.01) {
			const start = phone ? 1 : 1.22;
			let count = 0;
			evidence.forEach((one, index) => {
				const seen = presence[index];
				if (seen < 0.02 || count > 1) {
					shuffledAt[index] = -1;
					return;
				}
				count += 1;
				const slot = index % 2;
				if (held.held[slot] !== index) {
					held.held[slot] = index;
					page.draw(one);
					upload(gl, textures.code[slot], page.canvas);
				}
				// as large as the trace can be and still end on the screen
				let far = start;
				while (
					far < 9 &&
					project(SPREAD[0] + OUT[0] * far, 0, SPREAD[1] + OUT[1] * far)[0] <
						width * (phone ? 0.95 : 0.93)
				) {
					far += 0.05;
				}
				const letters = one.signal.length;
				const size = Math.min((far - start) / (letters * 0.6), 0.46);
				const unit = (size * 0.6) / COLUMN;
				const slides = (1 - seen) * (place > index + 0.5 ? 0.3 : -0.3);
				const left = start + slides - START * 0.6 * size;
				const along = left + CODE.width * unit;
				const side = (CODE.height / 2) * unit;
				const lit = proving * clamp(seen * 2 - 1);
				const ink = isLight(one.color)
					? [0.015, 0.03, 0.03, lit * 0.95]
					: [1, 1, 1, lit];
				const vertices = [
					[left, -side, 0, 0],
					[along, -side, 1, 0],
					[left, side, 0, 1],
					[along, side, 1, 1],
				].flatMap(([l, t, u, v]) => [
					SPREAD[0] + OUT[0] * l - OUT[1] * t,
					SPREAD[1] + OUT[1] * l + OUT[0] * t,
					u,
					v,
					...ink,
				]);
				const at = screen(programs.code);
				// in real time, so a slow computer doesn't shuffle for longer
				if (shuffledAt[index] < 0 && (seen > 0.5 || count > 1)) {
					shuffledAt[index] = performance.now();
				}
				const since = (performance.now() - shuffledAt[index]) / 1000;
				const mixed = shuffledAt[index] < 0 ? 0 : since / SHUFFLE;
				gl.uniform1f(at.CTX, proving * seen);
				gl.uniform1f(at.MIX, calm ? 2 : mixed);
				gl.uniform1f(at.TK, Math.floor(clock * 16) % 997);
				gl.uniform3f(at.CE, COLUMN / CODE.width, START, letters);
				gl.bindTexture(gl.TEXTURE_2D, textures.code[slot]);
				lie(vertices, gl.TRIANGLE_STRIP);
			});
		}

		// the dust behind the glass, the glass, then the dust in front of it
		const dust = (side: number) => {
			const at = screen(programs.dust);
			gl.uniform1f(at.SIDE, side);
			gl.uniform1f(at.DP, ratio);
			gl.blendFunc(gl.ONE, gl.ONE);
			gl.drawArrays(gl.POINTS, 0, DUST);
		};
		dust(1);
		const at = screen(programs.place);
		const enter = project(-0.716, 0, 0);
		const leave = project(0.716, 0, 0);
		gl.uniform4f(
			at.PA,
			enter[0] * ratio,
			enter[1] * ratio,
			leave[0] * ratio,
			leave[1] * ratio,
		);
		gl.uniform4f(at.BX, ...box);
		gl.bindTexture(gl.TEXTURE_2D, textures.glass);
		gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		dust(-1);
	}

	/**
	 * Where each name lies in its own color, as corners for the graphics card.
	 * The first names keep their place; the others join where there's room to
	 * read them.
	 */
	function placeNames(
		bands: Band[],
		naming: number,
		spread: number,
		project: (x: number, y: number, z: number) => readonly [number, number],
	) {
		const phone = isPhone();
		const edge = phone
			? { left: 10, right: width - 10, bottom: height * 0.93 }
			: { left: 0, right: width - 26, bottom: height * 0.9 };
		const vertices: number[] = [];
		const taken: number[] = [];
		const rank = ({ name }: Band) => RANK.get(name) ?? 0;
		for (const band of [...bands].sort((a, b) => rank(a) - rank(b))) {
			let seen = naming * clamp(band.share * 2 - 1);
			if (seen < 0.02) continue;
			const middle = (band.from + band.to - 1) * spread;
			const long = Math.hypot(1, middle);
			const dx = (OUT[0] - OUT[1] * middle) / long;
			const dz = (OUT[1] + OUT[0] * middle) / long;
			const point = (along: number, side = 0) =>
				[
					SPREAD[0] + dx * along + dz * side,
					SPREAD[1] + dz * along - dx * side,
				] as const;
			const onScreen = (along: number, side = 0) => {
				const [x, z] = point(along, side);
				return project(x, 0, z);
			};
			// it ends where the color leaves the screen
			let far = 1.2;
			for (; far < 16; far += 0.05) {
				const [x, y] = onScreen(far);
				if (x < edge.left || x > edge.right || y > edge.bottom) break;
			}
			const wide = (band.to - band.from) * 2 * spread * (far - 1);
			const a = onScreen(far - 0.4);
			const b = onScreen(far - 0.4, 0.34);
			const pixels = Math.hypot(a[0] - b[0], a[1] - b[1]);
			const size = 0.34 * Math.min((phone ? 15 : 18) / pixels, 1.2);
			const tall = Math.min(size, Math.max(wide * 1.5, size * 0.72));
			const room =
				(Math.min(9, ...taken.map((other) => Math.abs(other - middle))) * far) /
				tall;
			if (room < 1.02) continue;
			seen *= clamp((room - 1.02) * 6);
			taken.push(middle);
			const box = lettered.boxes[band.name];
			const start = far - (tall * box.w) / box.h;
			if (start < 1.5) continue;
			const ink = isLight(band.color)
				? [0.02, 0.025, 0.04, seen * 0.92]
				: [1, 1, 1, seen * 0.95];
			const corner = (u: number, v: number) => [
				...point(mix(start, far, u), tall * (0.5 - v)),
				(box.x + box.w * u) / NAMES,
				(box.y + box.h * v) / NAMES,
				...ink,
			];
			vertices.push(
				...corner(0, 0),
				...corner(1, 0),
				...corner(0, 1),
				...corner(0, 1),
				...corner(1, 0),
				...corner(1, 1),
			);
		}
		return vertices;
	}

	setUp();
	canvas.addEventListener(
		"webglcontextlost",
		(event) => {
			event.preventDefault();
			ready = undefined;
		},
		{ signal },
	);
	canvas.addEventListener(
		"webglcontextrestored",
		() => {
			setUp();
			settled = false;
			wake();
		},
		{ signal },
	);
	addEventListener("scroll", read, { passive: true, signal });
	document.addEventListener(
		"visibilitychange",
		() => {
			last = 0;
			wake();
		},
		{ signal },
	);
	if (matchMedia("(hover: hover)").matches && !calm) {
		addEventListener(
			"pointermove",
			(event) => {
				mouse.toX = (event.clientX / width) * 2 - 1;
				mouse.toY = (event.clientY / height) * 2 - 1;
				wake();
			},
			{ passive: true, signal },
		);
	}
	const sized = new ResizeObserver(() => {
		measure();
		read();
	});
	sized.observe(stage);
	const seen = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		last = 0;
		wake();
	});
	seen.observe(stage);
	// drawn again in the page's own fonts, once they are here
	void Promise.allSettled(FONTS.map((font) => document.fonts.load(font))).then(
		() => {
			if (signal.aborted) return;
			lettered = names();
			if (ready) {
				upload(ready.gl, ready.textures.names, lettered.canvas);
				ready.held.fill(-1);
			}
			settled = false;
			wake();
		},
	);

	return {
		/** Scrolls to where the light is on one of them. */
		show(index: number) {
			const at = (turning() + 0.75 + (index + 0.5) * STEP) / PACE;
			scrollTo({
				top: top + at * height,
				behavior: calm ? "auto" : "smooth",
			});
		},
		stop() {
			stopped.abort();
			sized.disconnect();
			seen.disconnect();
			cancelAnimationFrame(frame);
		},
	};
}
