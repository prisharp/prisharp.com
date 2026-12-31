import { link, type Program, texture } from "@/gl";
import { dot, FACING, look, OUT, type Vector } from "@/landing/scene/camera";
import { NOISE, noise } from "@/landing/scene/noise";
import DUST_FRAG from "@/landing/scene/shaders/dust.frag?raw";
import DUST_VERT from "@/landing/scene/shaders/dust.vert?raw";
import FLOOR_FRAG from "@/landing/scene/shaders/floor.frag?raw";
import PLACE_FRAG from "@/landing/scene/shaders/glass-place.frag?raw";
import PLACE_VERT from "@/landing/scene/shaders/glass-place.vert?raw";
import GLASS_FRAG from "@/landing/scene/shaders/glass.frag?raw";
import LIGHT_GLSL from "@/landing/scene/shaders/light.glsl?raw";
import SCREEN_FRAG from "@/landing/scene/shaders/screen.frag?raw";
import { clamp, isCalm, mix, smooth } from "@/math";
import SCREEN_VERT from "@/screen.vert?raw";

const LIGHT = `#define WHITE\n${LIGHT_GLSL}`;
const DUST = 130;
/** How long the light takes to come in and open, in milliseconds. */
const OPENING = 1700;

/**
 * Where the camera is, in degrees and in the glass's own size, and where the
 * glass lands: its size as a share of the height, and its middle.
 */
const WIDE = {
	turn: 118,
	tilt: 27,
	away: 4.6,
	size: 0.33,
	x: 0.72,
	y: 0.72,
	opens: 14,
};
const TALL = {
	turn: 118,
	tilt: 30,
	away: 5,
	size: 0.15,
	x: 0.5,
	y: 0.44,
	opens: 12,
};
/** How wide a box is, for its height, when the words have room beside the glass. */
const BESIDE = 1.25;

function prepare(gl: WebGL2RenderingContext) {
	const programs = {
		floor: link(gl, SCREEN_VERT, LIGHT + FLOOR_FRAG),
		// the glass is kept between frames, so the light in it has to hold still
		glass: link(gl, SCREEN_VERT, `#define STILL\n${LIGHT}${GLASS_FRAG}`),
		screen: link(gl, SCREEN_VERT, SCREEN_FRAG),
		place: link(gl, PLACE_VERT, PLACE_FRAG),
		dust: link(gl, LIGHT + DUST_VERT, DUST_FRAG),
	};
	const white = texture(gl);
	const pixel = new Uint8Array([235, 235, 235, 255]);
	const { TEXTURE_2D, RGBA, UNSIGNED_BYTE } = gl;
	gl.texImage2D(TEXTURE_2D, 0, RGBA, 1, 1, 0, RGBA, UNSIGNED_BYTE, pixel);
	const smoke = texture(gl, { mipmaps: true, repeat: true });
	gl.texImage2D(
		TEXTURE_2D,
		0,
		RGBA,
		NOISE,
		NOISE,
		0,
		RGBA,
		UNSIGNED_BYTE,
		noise(),
	);
	gl.generateMipmap(TEXTURE_2D);
	const kept = () => ({ texture: texture(gl), frame: gl.createFramebuffer() });
	return {
		programs,
		white,
		smoke,
		floor: kept(),
		glass: kept(),
		/** What the kept glass was drawn for, and how finely. */
		glassFor: "",
		samples: 0,
	};
}

/**
 * Draws the prism with one white light, or with none coming out of it, and
 * returns what stops it. Nothing is drawn where the browser can't.
 */
export function startScene(canvas: HTMLCanvasElement, lit: boolean) {
	const gl = canvas.getContext("webgl2", { antialias: false, alpha: false });
	if (!gl) return () => {};
	const calm = isCalm();
	const stopped = new AbortController();
	const { signal } = stopped;
	let ready: ReturnType<typeof prepare> | undefined;
	let opened = calm ? 1 : 0;
	let clock = 20;
	let last = 0;
	let frame = 0;
	let visible = true;
	// a slower graphics card draws the soft parts smaller, and never the glass
	let soft = 0.6;
	let slowFrames = 0;

	const setUp = () => {
		try {
			ready = prepare(gl);
		} catch (error) {
			ready = undefined;
			console.warn("Prisharp's prism isn't drawn:", error);
		}
	};
	const wake = () => {
		if (!frame && ready && visible && !document.hidden && !signal.aborted) {
			frame = requestAnimationFrame(tick);
		}
	};

	function tick(time: number) {
		frame = 0;
		const gap = time - (last || time - 16);
		// with nothing but the light drifting, half the frames do
		if (opened === 1 && last && !calm && gap < 30) return wake();
		last = time;
		if (!calm) clock += Math.min(gap, 60) / 625;
		opened = Math.min(1, opened + Math.min(gap, 60) / OPENING);
		if (gap < 50) slowFrames = 0;
		else if (++slowFrames > 10 && soft > 0.3) {
			soft *= 0.8;
			slowFrames = 0;
		}
		if (ready) draw(ready);
		if (!calm || (ready?.samples ?? 0) < 10) wake();
	}

	function draw(held: ReturnType<typeof prepare>) {
		const { programs } = held;
		const { clientWidth: width, clientHeight: height } = canvas;
		if (!width || !height || !gl) return;
		const ratio = Math.min(devicePixelRatio || 1, 2);
		const w = Math.round(width * ratio);
		const h = Math.round(height * ratio);
		if (canvas.width !== w || canvas.height !== h) {
			canvas.width = w;
			canvas.height = h;
		}
		const shot = width / height < BESIDE ? TALL : WIDE;
		const { away } = shot;
		const camera = look(shot.turn * FACING, shot.tilt * FACING);
		const scale = shot.size * height;
		const centerX = shot.x * width;
		const centerY = shot.y * height;
		/** Where a point of the scene lands on the screen, in its pixels. */
		const project = (x: number, y: number, z: number) => {
			const seen: Vector = [
				x + camera.FW[0] * away,
				y - 0.2 + camera.FW[1] * away,
				z + camera.FW[2] * away,
			];
			const near = away / dot(seen, camera.FW);
			return [
				(centerX + dot(seen, camera.RT) * near * scale) * ratio,
				(centerY - dot(seen, camera.UP) * near * scale) * ratio,
			] as const;
		};

		// the light comes in first, then opens
		const enters = lit ? smooth(clamp(opened * 2.4)) : 0;
		const opens = lit ? smooth(clamp((opened - 0.36) / 0.64)) : 0;
		const uniforms = {
			CAM: away,
			H: mix(0.01, Math.tan(shot.opens * FACING), opens),
			T: clock,
			NB: 6,
			END: 22,
			GO: mix(-14, 1, enters),
			OPEN: clamp(opens * 2.2),
		};
		/** Starts a program, with the camera and the light in the sizes it draws at. */
		const use = ({ program, at }: Program, density = ratio) => {
			gl.useProgram(program);
			if (at.R) gl.uniform2f(at.R, width * density, height * density);
			if (at.P) gl.uniform2f(at.P, centerX * density, centerY * density);
			if (at.DOUT) gl.uniform2f(at.DOUT, ...OUT);
			if (at.S) gl.uniform1f(at.S, scale * density);
			for (const [name, value] of Object.entries(uniforms)) {
				if (at[name]) gl.uniform1f(at[name], value);
			}
			for (const axis of ["RT", "UP", "FW"] as const) {
				if (at[axis]) gl.uniform3f(at[axis], ...camera[axis]);
			}
			if (at.FAN) gl.uniform1i(at.FAN, 1);
			if (at.NZ) gl.uniform1i(at.NZ, 2);
			if (at.X) gl.uniform1i(at.X, 0);
			return at;
		};
		const { TEXTURE_2D, FRAMEBUFFER, RGBA } = gl;
		/** Draws into a kept picture of this size. */
		const into = (
			{ texture, frame }: typeof held.floor,
			w: number,
			h: number,
		) => {
			gl.bindTexture(TEXTURE_2D, texture);
			gl.texImage2D(TEXTURE_2D, 0, RGBA, w, h, 0, RGBA, gl.UNSIGNED_BYTE, null);
			gl.bindFramebuffer(FRAMEBUFFER, frame);
			gl.framebufferTexture2D(
				FRAMEBUFFER,
				gl.COLOR_ATTACHMENT0,
				TEXTURE_2D,
				texture,
				0,
			);
			gl.bindTexture(TEXTURE_2D, null);
			gl.viewport(0, 0, w, h);
		};
		gl.activeTexture(gl.TEXTURE1);
		gl.bindTexture(TEXTURE_2D, held.white);
		gl.activeTexture(gl.TEXTURE2);
		gl.bindTexture(TEXTURE_2D, held.smoke);
		gl.activeTexture(gl.TEXTURE0);
		gl.disable(gl.BLEND);

		// 1. the floor, the light and the mist: soft, so a smaller size is enough
		into(held.floor, Math.round(width * soft), Math.round(height * soft));
		use(programs.floor, soft);
		gl.drawArrays(gl.TRIANGLES, 0, 3);

		// 2. the glass, inside its own frame, and only until it's drawn finely
		const corners = [
			[0, -1.24],
			[-1.074, 0.62],
			[1.074, 0.62],
		].flatMap(([x, z]) => [-0.46, 0, 0.44].map((y) => project(x, y, z)));
		const xs = corners.map(([x]) => x);
		const ys = corners.map(([, y]) => y);
		const x0 = Math.max(0, Math.floor(Math.min(...xs)) - 2);
		const y0 = Math.max(0, Math.floor(Math.min(...ys)) - 2);
		const box = [
			x0,
			y0,
			Math.max(1, Math.min(w, Math.ceil(Math.max(...xs)) + 2) - x0),
			Math.max(1, Math.min(h, Math.ceil(Math.max(...ys)) + 2) - y0),
		] as const;
		const looks = [w, h, opened].join();
		const samples = looks === held.glassFor ? 10 : 2;
		if (samples > held.samples || looks !== held.glassFor) {
			held.glassFor = looks;
			held.samples = samples;
			into(held.glass, box[2], box[3]);
			const at = use(programs.glass);
			gl.uniform4f(at.BX, ...box);
			gl.uniform1i(at.AA, samples);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		}

		// 3. all of it together, with dust behind the glass and in front of it
		gl.bindFramebuffer(FRAMEBUFFER, null);
		gl.viewport(0, 0, w, h);
		gl.bindTexture(TEXTURE_2D, held.floor.texture);
		use(programs.screen);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		gl.enable(gl.BLEND);
		const dust = (side: number) => {
			const at = use(programs.dust);
			gl.uniform1f(at.SIDE, side);
			gl.uniform1f(at.DP, ratio);
			gl.blendFunc(gl.ONE, gl.ONE);
			gl.drawArrays(gl.POINTS, 0, DUST);
		};
		dust(1);
		const at = use(programs.place);
		gl.uniform4f(at.PA, ...project(-0.716, 0, 0), ...project(0.716, 0, 0));
		gl.uniform4f(at.BX, ...box);
		gl.bindTexture(TEXTURE_2D, held.glass.texture);
		gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		dust(-1);
	}

	setUp();
	const again = () => {
		last = 0;
		wake();
	};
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
			again();
		},
		{ signal },
	);
	document.addEventListener("visibilitychange", again, { signal });
	const sized = new ResizeObserver(again);
	sized.observe(canvas);
	const seen = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		again();
	});
	seen.observe(canvas);
	return () => {
		stopped.abort();
		sized.disconnect();
		seen.disconnect();
		cancelAnimationFrame(frame);
	};
}
