import { crawl, technologies, type Trend } from "virtual:catalog/trends";

export const byId = new Map(technologies.map((tech) => [tech.id, tech]));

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
