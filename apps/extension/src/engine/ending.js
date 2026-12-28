// What to say about a technology that is shutting down, or that its makers no
// longer support, from the `ending` in its file. The popup and prisharp.com
// both read it here, as they draw, so "Shutting down" becomes "Shut down" by
// itself on the day after the last one.

/** The labels an `ending` can carry. */
export const LABELS = ["Shutting down", "No longer supported"];

const pad = (number) => String(number).padStart(2, "0");

/** A day where the reader is, as 2027-03-31. */
const dayOf = (now) =>
	`${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

/** 2027-03-31 as "31 March 2027", and 2022-01 as "January 2022". */
const written = (date) =>
	new Intl.DateTimeFormat("en-GB", {
		day: date.length > 7 ? "numeric" : undefined,
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(date));

/**
 * The label, the same with its date, and the page that says so; nothing for a
 * technology with no `ending`.
 *
 * @param {{ ending?: { label: string, date: string, source: string } }} tech
 */
export function endingOf({ ending }, now = new Date()) {
	if (!ending) return undefined;
	const { date, source } = ending;
	if (ending.label === "No longer supported") {
		return {
			label: ending.label,
			text: `${ending.label} since ${written(date)}`,
			source,
		};
	}
	const label = dayOf(now) > date ? "Shut down" : ending.label;
	return { label, text: `${label} on ${written(date)}`, source };
}
