import { clamp, mix, smooth } from "../math";

export const NOISE = 256;

/**
 * Smoke, as a picture that repeats: two soft layers and a finer one, in its
 * red, green and blue. It's worked out once, not on every pixel of every frame.
 */
export function noise() {
	const pixels = new Uint8Array(NOISE * NOISE * 4);
	let seed = 7;
	const random = () => {
		seed = (seed * 16807) % 2147483647;
		return seed / 2147483647;
	};
	for (let channel = 0; channel < 3; channel += 1) {
		const values = new Float32Array(NOISE * NOISE);
		let weight = 1;
		let total = 0;
		for (let cells = channel === 2 ? 32 : 4; cells <= 128; cells *= 2) {
			const grid = Float32Array.from({ length: cells * cells }, random);
			for (let y = 0; y < NOISE; y += 1) {
				const row = (y / NOISE) * cells;
				const top = Math.floor(row);
				const down = smooth(row - top);
				const a = top * cells;
				const b = ((top + 1) % cells) * cells;
				for (let x = 0; x < NOISE; x += 1) {
					const column = (x / NOISE) * cells;
					const left = Math.floor(column);
					const right = (left + 1) % cells;
					const across = smooth(column - left);
					values[y * NOISE + x] +=
						weight *
						mix(
							mix(grid[a + left], grid[a + right], across),
							mix(grid[b + left], grid[b + right], across),
							down,
						);
				}
			}
			total += weight;
			weight *= 0.55;
		}
		for (let at = 0; at < values.length; at += 1) {
			pixels[at * 4 + channel] =
				clamp((values[at] / total - 0.5) * 1.7 + 0.5) * 255;
		}
	}
	return pixels;
}
