import { pages, type Listed } from "virtual:catalog/pages";

/** The page listing every technology that has one of its own. */
export const INDEX = "/technologies/";

/**
 * The technology an address names, none on the list of them all. The host
 * answers with and without the last slash, so both are read.
 */
export const pageOf = (path: string) => {
	const address = path.replace(/(?:\/index\.html|\/)?$/, "/");
	return pages.find((tech) => tech.path === address);
};

export { number } from "./words";

/** A share of a list's sites, to a tenth: "24.7%", or "<0.1%". */
export function share(count: number, of: number) {
	const value = (count / of) * 100;
	return value > 0 && value < 0.05 ? "<0.1%" : `${value.toFixed(1)}%`;
}

export const titleOf = (tech: Listed) =>
	`${tech.name}: how many sites use it, and how to tell · Prisharp`;

/** The day the sites were visited, as "13 December 2026". */
export const day = (date: string) =>
	new Intl.DateTimeFormat("en-GB", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(date));
