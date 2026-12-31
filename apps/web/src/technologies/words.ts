/** 1952 as "1,952". */
export const number = (value: number) => value.toLocaleString("en");

export const sitesOf = (count: number) =>
	count === 1 ? "1 site" : `${number(count)} sites`;

/** A share in whole percent, or to a tenth under 1%. */
export const percent = (part: number, of: number) => {
	const value = of ? (100 * part) / of : 0;
	if (value === 0 || value >= 0.95) return `${Math.round(value)}%`;
	return value < 0.05 ? "<0.1%" : `${value.toFixed(1)}%`;
};

/** A share to a tenth: "24.7%", or "<0.1%". */
export function share(count: number, of: number) {
	const value = (count / of) * 100;
	return value > 0 && value < 0.05 ? "<0.1%" : `${value.toFixed(1)}%`;
}

/** The names as a sentence says them: "React, Vue and Svelte". */
const list = new Intl.ListFormat("en-GB");
export const listOf = (names: string[]) => list.format(names);
/** The same sentence in parts, to draw each name on its own. */
export const partsOf = (names: string[]) => list.formatToParts(names);

/** A month of visits, 2026-12, as "December 2026". */
export const monthOf = (month: string) =>
	new Intl.DateTimeFormat("en-GB", {
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(`${month}-01`));

/** The day of a visit, as "December 13, 2026". */
export const day = (date: string) =>
	new Intl.DateTimeFormat("en-US", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(date));
