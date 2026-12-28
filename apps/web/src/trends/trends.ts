import {
	combinations,
	crawl,
	technologies,
	type Trend,
} from "virtual:catalog/trends";

const byId = new Map(technologies.map((tech) => [tech.id, tech]));

/** Its shares of the sites that showed their page, from 0 to 1. */
export const topShare = (tech: Trend) => tech.top / crawl.sites.opened;
export const smallShare = (tech: Trend) => tech.small / crawl.sample.opened;

/** The orders the list can be in, by the name its menu gives each. */
export const ORDERS: Record<string, (tech: Trend) => number> = {
	"Most used on popular sites": topShare,
	"Most used on smaller sites": smallShare,
	"More on popular sites": (tech) => topShare(tech) - smallShare(tech),
	"More on smaller sites": (tech) => smallShare(tech) - topShare(tech),
};
export const FIRST = Object.keys(ORDERS)[0];

/** The technologies on enough sites, in one of the orders. */
export const ranked = (order: string, category = "") =>
	technologies
		.filter((tech) => tech.listed && (!category || tech.category === category))
		.sort((a, b) => ORDERS[order](b) - ORDERS[order](a));

/** The categories the list has, A to Z. */
export const CATEGORIES = [
	...new Set(ranked(FIRST).map((tech) => tech.category)),
].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));

/** The widest bar: the biggest share on either list. */
export const MOST = Math.max(
	...ranked(FIRST).flatMap((tech) => [topShare(tech), smallShare(tech)]),
);

export type Together = { tools: Trend[]; count: number };

/** What the top sites use together, all of it or only with one technology. */
export const together = (id = ""): Together[] =>
	combinations
		.filter(({ ids }) => !id || ids.includes(id))
		.map(({ ids, count }) => ({
			// the one asked for first, so each line reads from it
			tools: (id ? [id, ...ids.filter((other) => other !== id)] : ids).map(
				(id) => byId.get(id) as Trend,
			),
			count,
		}));

/** The technologies in any combination, A to Z. */
export const TOGETHER = [...new Set(combinations.flatMap(({ ids }) => ids))]
	.map((id) => byId.get(id) as Trend)
	.sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
