/**
 * The color of a technology: its own, from its logo, made lighter only as far
 * as it takes to see it on the page.
 */

/** A color in OKLab, where a distance is about how different two look. */
type Lab = [lightness: number, a: number, b: number];

const linear = (v: number) =>
	v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
const gamma = (v: number) =>
	v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;

const rgb = (hex: string) =>
	[1, 3, 5].map((at) => linear(parseInt(hex.slice(at, at + 2), 16) / 255));

const lab = (hex: string): Lab => {
	const [r, g, b] = rgb(hex);
	const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
	const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
	const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
	return [
		0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
		1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
		0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
	];
};

const hex = ([L, a, b]: Lab) => {
	const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
	return `#${[
		4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
		-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
	]
		.map((v) => Math.round(255 * gamma(Math.min(1, Math.max(0, v)))))
		.map((v) => v.toString(16).padStart(2, "0"))
		.join("")}`;
};

const luminance = (color: string) => {
	const [r, g, b] = rgb(color);
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (one: string, other: string) => {
	const [dark, light] = [luminance(one), luminance(other)].sort(
		(a, b) => a - b,
	);
	return (light + 0.05) / (dark + 0.05);
};
export const distance = (one: string, other: string) => {
	const [a, b] = [lab(one), lab(other)];
	return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
};

/** The page, and the least a color stands out from it. */
export const PAPER = "#08090d";
export const LEAST_CONTRAST = 4.5;
/** Two lines closer than this look like the same color. */
export const APART = 0.13;

/** A technology with no logo to take a color from. */
const NO_LOGO = "#8d94a6";

/** A logo's color, as near its own lightness as can be seen on the page. */
export function seen(color = NO_LOGO) {
	const [L, a, b] = lab(color);
	let now = color;
	for (
		let lightness = L;
		contrast(now, PAPER) < LEAST_CONTRAST && lightness < 1;
		lightness += 0.01
	) {
		now = hex([lightness, a, b]);
	}
	return now;
}

/** The second of two lines' colors, lighter or darker where they look alike. */
export function apart(first: string, second: string) {
	if (distance(first, second) >= APART) return second;
	const [L, a, b] = lab(second);
	// the way with more room, which stays bright enough to be seen
	const by = L > 0.7 ? -0.01 : 0.01;
	let now = second;
	for (
		let lightness = Math.min(L, 0.96);
		distance(first, now) < APART && lightness > 0.45 && lightness < 0.97;
		lightness += by
	) {
		now = hex([lightness, a, b]);
	}
	return now;
}

/** A color as the parts a shader takes, from 0 to 1. */
export const parts = (color: string) =>
	[1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16) / 255) as [
		number,
		number,
		number,
	];
