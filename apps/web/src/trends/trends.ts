import { crawl, technologies, type Trend } from "virtual:catalog/trends";

export const byId = new Map(technologies.map((tech) => [tech.id, tech]));

/** The two lists of sites, with a technology's share of each, from 0 to 1. */
export const SHARES = {
	popular: (tech: Trend) => tech.top / crawl.sites.opened,
	smaller: (tech: Trend) => tech.small / crawl.sample.opened,
};
export type Sites = keyof typeof SHARES;

/** The technologies on enough sites, the most used on one of the lists first. */
export const ranked = (sites: Sites, category = "") =>
	technologies
		.filter((tech) => tech.listed && (!category || tech.category === category))
		.sort((a, b) => SHARES[sites](b) - SHARES[sites](a));

/** The categories the list has, A to Z. */
export const CATEGORIES = [
	...new Set(ranked("popular").map((tech) => tech.category)),
].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));

/** The ones the graph starts with. */
const FIRST = ["jquery", "react", "tailwind", "nextjs", "wordpress"];
/** How many it compares at most. */
export const LINES = 6;

/** The most used on popular sites first, as the graph colors the first two. */
export const inOrder = (list: Trend[]) =>
	list.toSorted((a, b) => b.top - a.top);

/** What the graph shows of a category: its most used, or a few known names. */
export const startOf = (category: string) =>
	category
		? ranked("popular", category)
				.filter((tech) => tech.values.length > 0)
				.slice(0, 5)
		: inOrder(FIRST.map((id) => byId.get(id) as Trend));

/** The graph's technologies with one more, or without it if it's there. */
export function toggled(list: Trend[], tech: Trend) {
	if (list.includes(tech)) {
		// one line at least
		return list.length > 1 ? list.filter((other) => other !== tech) : list;
	}
	// the ones that have been there the shortest stay
	return [...list, tech].slice(-LINES);
}

/**
 * The ones in a row from one to another, either way, as Shift picks them: as
 * many as the graph has room for, starting at the first.
 */
export function between(list: Trend[], from: Trend, to: Trend) {
	const start = list.indexOf(from);
	const end = list.indexOf(to);
	const run =
		start <= end
			? list.slice(start, end + 1)
			: list.slice(end, start + 1).reverse();
	return run.filter((tech) => tech.values.length > 0).slice(0, LINES);
}
