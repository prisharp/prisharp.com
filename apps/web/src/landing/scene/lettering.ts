import { BRANDS } from "../brands";
import type { Evidence } from "../evidence";

const SANS = '"Geist Variable", system-ui, sans-serif';
const MONO = '"Geist Mono Variable", ui-monospace, monospace';
/** The fonts the drawings need before they are drawn. */
export const FONTS = [`500 44px ${SANS}`, `500 64px ${MONO}`];

const sheet = (width: number, height: number) => {
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	return canvas;
};

/** The size of the drawing with the names. */
export const NAMES = 1024;
type Box = { x: number; y: number; w: number; h: number };

/** Every name in the light, in one drawing, and where each is in it. */
export function names() {
	const canvas = sheet(NAMES, NAMES);
	const boxes: Record<string, Box> = {};
	const pen = canvas.getContext("2d");
	if (!pen) return { canvas, boxes };
	pen.font = FONTS[0];
	pen.fillStyle = "#fff";
	pen.textBaseline = "middle";
	BRANDS.forEach(([name], index) => {
		const x = (index % 3) * 341 + 6;
		const y = Math.floor(index / 3) * 64 + 32;
		pen.fillText(name, x, y);
		boxes[name] = {
			x: x - 4,
			y: y - 29,
			w: pen.measureText(name).width + 8,
			h: 58,
		};
	});
	return { canvas, boxes };
}

/** The size of the drawing with a page's code. */
export const CODE = { width: 2048, height: 1024 };
const LETTER = 64;
/** How wide one letter of the code is, and the column the trace starts at. */
export const COLUMN = LETTER * 0.6;
export const START = 14;
// code.frag shuffles the letters by the same two numbers
const MIDDLE = 512;
const LINE = 104;

/**
 * A piece of a page's code: the trace in green and the rest in red, which the
 * shader takes apart to light them differently.
 */
export function code() {
	const canvas = sheet(CODE.width, CODE.height);
	const pen = canvas.getContext("2d");
	const write = (text: string, column: number, y: number, color: string) => {
		if (!pen) return;
		pen.fillStyle = color;
		// letter by letter, so each stands in its own column
		for (let at = 0; at < text.length; at += 1) {
			pen.fillText(text[at], (column + at) * COLUMN, y);
		}
	};
	return {
		canvas,
		draw({ signal, before, after, around }: Evidence) {
			if (!pen) return;
			pen.fillStyle = "#000";
			pen.fillRect(0, 0, CODE.width, CODE.height);
			pen.font = FONTS[1];
			pen.textBaseline = "middle";
			around.forEach((line, index) => {
				const row = index < 4 ? index - 4 : index - 3;
				write(line, 2 + ((index * 3) % 5), MIDDLE + row * LINE, "#f00");
			});
			write(before, START - before.length, MIDDLE, "#f00");
			write(after, START + signal.length, MIDDLE, "#f00");
			write(signal, START, MIDDLE, "#0f0");
		},
	};
}
