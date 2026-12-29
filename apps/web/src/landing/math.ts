export const clamp = (x: number, low = 0, high = 1) =>
	Math.min(high, Math.max(low, x));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** Eases in and out of a number that is already from 0 to 1. */
export const smooth = (x: number) => x * x * (3 - 2 * x);
/** From 0 to 1, eased, as `x` goes from one number to another. */
export const ramp = (x: number, from: number, to: number) =>
	smooth(clamp((x - from) / (to - from)));

/** The width a computer's layout starts at, the same as the `@md:` classes. */
export const WIDE = 768;

/** Whether the visitor asked for less motion. */
export const isCalm = () =>
	matchMedia("(prefers-reduced-motion: reduce)").matches;
