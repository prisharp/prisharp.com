/** How many points of a curve the graph draws. */
export const SAMPLES = 512;

/** A curve through every value that never goes past one, as points of it. */
export function curve(values: number[]) {
	const last = values.length - 1;
	const steps = values.slice(1).map((value, at) => value - values[at]);
	const slopes = values.map((_, at) => {
		if (at === 0) return steps[0];
		if (at === last) return steps[last - 1];
		const before = steps[at - 1];
		const after = steps[at];
		return before * after <= 0 ? 0 : 2 / (1 / before + 1 / after);
	});
	return Array.from({ length: SAMPLES }, (_, sample) => {
		const x = (sample / (SAMPLES - 1)) * last;
		const at = Math.min(last - 1, Math.floor(x));
		const t = x - at;
		const t2 = t * t;
		const t3 = t2 * t;
		return (
			values[at] * (2 * t3 - 3 * t2 + 1) +
			slopes[at] * (t3 - 2 * t2 + t) +
			values[at + 1] * (3 * t2 - 2 * t3) +
			slopes[at + 1] * (t3 - t2)
		);
	});
}
