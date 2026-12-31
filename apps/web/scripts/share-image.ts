// Draws the picture a technology's page is shared with: the top of the page,
// with its name larger. It is made of outlines, as the build has no browser to
// lay the code on the light the way the page does.
import { type Font, create } from "fontkit";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

export const WIDTH = 1200;
export const HEIGHT = 630;

/** What the picture says, and where the code lies in it. */
export type Shared = {
	name: string;
	category: string;
	color: string;
	/** The lines of code, each with its place on the light, as CSS writes it. */
	code: { text: string; place: string }[];
	/** The size the code is laid at before it's put in place. */
	size: number;
};

const EDGE = 56;
const TOP = 44;
/** The name's size: the largest, and the smallest on one line and on two. */
const LARGEST = 124;
const ONE_LINE = 88;
const TWO_LINES = 92;
const SMALLEST = 48;
/** The logo and the room after it, as parts of the name's size. */
const LOGO = 0.98;
const ASIDE = LOGO + 0.24;
const CATEGORY = 32;

type Point = [x: number, y: number];

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));

const fontsOf = (name: string) =>
	["latin", "latin-ext", "vietnamese", "cyrillic", "extra"].map(
		(part) =>
			create(
				readFileSync(
					at(
						`../node_modules/@fontsource/${name}/files/${name}-${part}-500-normal.woff2`,
					),
				),
			) as Font,
	);
const sans = fontsOf("geist");
const mono = fontsOf("geist-mono");

/** The parts of a text, each with the first font that has all its letters. */
function runs(fonts: Font[], text: string) {
	const list: { font: Font; text: string }[] = [];
	for (const letter of text) {
		const font = fonts.find((font) =>
			font.hasGlyphForCodePoint(letter.codePointAt(0) as number),
		);
		if (!font) throw new Error(`No font has the ${letter} of ${text}`);
		const last = list.at(-1);
		if (last?.font === font) last.text += letter;
		else list.push({ font, text: letter });
	}
	return list;
}

const LETTERS = {
	moveTo: "M",
	lineTo: "L",
	quadraticCurveTo: "Q",
	bezierCurveTo: "C",
	closePath: "Z",
};

/**
 * A line of text as an outline and how wide it is, from its baseline's start.
 * `put` moves each of its points; `spacing` is a part of the size.
 */
function outline(
	fonts: Font[],
	text: string,
	size: number,
	spacing: number,
	put: (point: Point) => Point,
) {
	let x = 0;
	let path = "";
	for (const run of runs(fonts, text)) {
		const scale = size / run.font.unitsPerEm;
		const { glyphs, positions } = run.font.layout(run.text);
		for (const [index, glyph] of glyphs.entries()) {
			const { xAdvance, xOffset, yOffset } = positions[index];
			for (const { command, args } of glyph.path.commands) {
				path += LETTERS[command];
				for (let i = 0; i < args.length; i += 2) {
					path += `${put([
						x + (args[i] + xOffset) * scale,
						-(args[i + 1] + yOffset) * scale,
					])
						.map((value) => value.toFixed(2))
						.join(" ")} `;
				}
			}
			x += xAdvance * scale + spacing * size;
		}
	}
	return { path, width: x - spacing * size };
}

/** How far under the top of a line as high as its size the baseline is. */
function baseline([{ ascent, descent, unitsPerEm }]: Font[], size: number) {
	const [up, down] = [ascent / unitsPerEm, -descent / unitsPerEm];
	return size * ((1 - up - down) / 2 + up);
}

const nameWidth = (text: string, size: number) =>
	outline(sans, text, size, -0.05, (point) => point).width;

/** The name's lines, as large as they fit beside the logo. */
export function fitted(name: string) {
	const fits = (lines: string[], size: number) =>
		Math.max(...lines.map((line) => nameWidth(line, size))) <=
		WIDTH - 2 * EDGE - size * ASIDE;
	const largest = (lines: string[], from: number, to: number) => {
		for (let size = from; size >= to; size -= 2) {
			if (fits(lines, size)) return { lines, size };
		}
		return undefined;
	};
	const words = name.split(" ");
	// on two lines, the two that are nearest in length
	const halves = words
		.slice(1)
		.map((_, index) => [
			words.slice(0, index + 1).join(" "),
			words.slice(index + 1).join(" "),
		])
		.sort(
			(a, b) =>
				Math.max(...a.map((line) => nameWidth(line, 1))) -
				Math.max(...b.map((line) => nameWidth(line, 1))),
		);
	const found =
		largest([name], LARGEST, ONE_LINE) ??
		(halves.length > 0
			? largest(halves[0], TWO_LINES, SMALLEST)
			: largest([name], ONE_LINE, SMALLEST));
	if (!found) throw new Error(`${name} doesn't fit its picture`);
	return found;
}

/** One line of code, lying on the light. */
function lying(
	{ code, size }: Shared,
	index: number,
	moved: (point: Point) => Point,
) {
	const { text, place } = code[index];
	const m = (place.match(/-?[\d.]+(?:e-?\d+)?/g) as string[])
		.slice(1) // the 3 of matrix3d
		.map(Number);
	const down = baseline(mono, size);
	const put = ([x, y]: Point): Point => {
		const line = y + down;
		const depth = m[3] * x + m[7] * line + 1;
		return moved([
			(m[0] * x + m[4] * line + m[12]) / depth,
			(m[1] * x + m[5] * line + m[13]) / depth,
		]);
	};
	const { path, width } = outline(mono, text, size, 0, put);
	if (index === 0) return `<path d="${path}" fill="#fff"/>`;
	// the others are faint, and fade at both ends
	const [start, end] = [put([0, -size / 4]), put([width, -size / 4])];
	const stops = [
		[0, 0],
		[0.25, 0.2],
		[0.6, 0.2],
		[1, 0],
	].map(([part, opacity]) => {
		const far =
			(put([width * part, -size / 4])[0] - start[0]) / (end[0] - start[0]);
		return `<stop offset="${far}" stop-color="#bdcbf2" stop-opacity="${opacity}"/>`;
	});
	return `<linearGradient id="fade${index}" gradientUnits="userSpaceOnUse" x1="${start[0]}" y1="${start[1]}" x2="${end[0]}" y2="${end[1]}">${stops.join("")}</linearGradient><path d="${path}" fill="url(#fade${index})"/>`;
}

/** The prism and the light, each covering the picture from its bottom left. */
const picture = (name: string) =>
	sharp(at(`../src/technologies/prism/${name}.webp`)).resize(WIDTH, HEIGHT, {
		fit: "cover",
		position: "left bottom",
	});
const scene = await picture("wide").removeAlpha().raw().toBuffer();
const light = await picture("wide-beam")
	.ensureAlpha()
	.extractChannel("alpha")
	.raw()
	.toBuffer();
/** How much larger the page's picture is drawn here. */
const { width, height } = await sharp(
	at("../src/technologies/prism/wide.webp"),
).metadata();
const scale = Math.max(WIDTH / width, HEIGHT / height);
/** How much of the page's picture is seen, in its own pixels. */
export const SHOWN = WIDTH / scale;

async function logoOf(file: string, size: number) {
	const { width, height } = await sharp(file).metadata();
	return sharp(file, {
		// an SVG is drawn at the size it's shown
		density: Math.min(
			2400,
			Math.max(72, (72 * size) / Math.max(width, height)),
		),
	})
		.resize(size, size, { fit: "contain", background: "#0000" })
		.png()
		.toBuffer();
}

/** The picture, as a JPEG. */
export async function shareImage(shared: Shared, logo: string) {
	const { lines, size } = fitted(shared.name);
	const left = EDGE + size * ASIDE;
	const text = (
		line: string,
		size: number,
		spacing: number,
		top: number,
		color: string,
	) => {
		const down = top + baseline(sans, size);
		const { path } = outline(sans, line, size, spacing, ([x, y]) => [
			x + left,
			y + down,
		]);
		return `<path d="${path}" fill="${color}"/>`;
	};
	const under = TOP + size * lines.length + Math.max(8, size * 0.1) + 3;
	const drawn = [
		...lines.map((line, index) =>
			text(line, size, -0.05, TOP + size * index, "#f4f5f9"),
		),
		text(shared.category, CATEGORY, -0.02, under, "#c3c8d6"),
		...shared.code.map((_, index) =>
			lying(shared, index, ([x, y]) => [
				x * scale,
				y * scale + HEIGHT - height * scale,
			]),
		),
	];
	const across = Math.round(size * LOGO);
	const raw = { width: WIDTH, height: HEIGHT };
	const beam = await sharp({
		create: { ...raw, channels: 3, background: shared.color },
	})
		.joinChannel(light, { raw: { ...raw, channels: 1 } })
		.png({ compressionLevel: 0 })
		.toBuffer();
	return sharp(scene, { raw: { ...raw, channels: 3 } })
		.composite([
			{ input: beam },
			{
				input: Buffer.from(
					`<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">${drawn.join("")}</svg>`,
				),
			},
			{ input: await logoOf(logo, across), left: EDGE, top: TOP + 1 },
		])
		.jpeg({ quality: 86, chromaSubsampling: "4:4:4", mozjpeg: true })
		.toBuffer();
}
