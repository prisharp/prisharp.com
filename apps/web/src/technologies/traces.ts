/** The longest a trace is and still reads in the light. */
const LONGEST = 44;

/** Without what an address starts with, or the dots at either end. */
const trimmed = (text: string) =>
	text
		.replace(/^…*(?:(?:https?:)?\/\/)?…*/, "")
		.replace(/…+$/, "")
		.trim();

/**
 * Up to three traces to lay in the light, the most telling first. One too long
 * for it comes after the others, and is cut short.
 */
export function linesOf(traces: string[]) {
	const lines = [...new Set(traces.map(trimmed))].filter(
		(text) => text.length > 2,
	);
	const fits = (text: string) => text.length <= LONGEST;
	return [
		...lines.filter(fits),
		...lines
			.filter((text) => !fits(text))
			.map((text) => `${text.slice(0, LONGEST - 1).trim()}…`),
	].slice(0, 3);
}
