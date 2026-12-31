import { pages, type Listed } from "virtual:catalog/pages";
import { type Filter, matching, plain } from "./filter";

/** A category and its technologies with a page, most used first. */
export type Category = { name: string; list: Listed[] };

/** The categories most people look for, first; then the most used. */
const FIRST = [
	"CMS",
	"Website builder",
	"E-commerce",
	"App framework",
	"UI framework",
	"CSS framework",
	"Analytics",
	"Hosting platform",
	"CDN",
	"Cookie consent",
	"Email & push",
	"Customer support",
];

const placeOf = (name: string) =>
	FIRST.includes(name) ? FIRST.indexOf(name) : FIRST.length;
const sitesOf = ({ list }: Category) =>
	list.reduce((sum, tech) => sum + tech.top, 0);

export const CATEGORIES: Category[] = [
	...new Set(pages.map((tech) => tech.category)),
]
	.map((name) => ({
		name,
		list: pages.filter((tech) => tech.category === name),
	}))
	.sort((a, b) => placeOf(a.name) - placeOf(b.name) || sitesOf(b) - sitesOf(a));

/** What was asked for: one technology, one category, or what has it in its name. */
export function answerOf(filter: Filter): {
	tech?: Listed;
	one?: Category;
	/** The technologies found besides it. */
	found: Listed[];
	/** The categories whose name starts with what is typed. */
	categories: Category[];
} {
	const asked = plain(filter.query);
	if (!asked) {
		const { category: name } = filter;
		const one =
			!filter.query.trim() && name
				? (CATEGORIES.find((category) => category.name === name) ?? {
						name,
						list: [],
					})
				: undefined;
		return { one, found: [], categories: [] };
	}
	const list = matching(pages, filter);
	const exact = list.find((tech) => plain(tech.name) === asked);
	const one = CATEGORIES.find(({ name }) => plain(name) === asked);
	if (one && !exact) return { one, found: [], categories: [] };
	const categories =
		asked.length > 1 && !exact
			? CATEGORIES.filter(({ name }) => plain(name).startsWith(asked))
			: [];
	const tech = exact ?? (list.length === 1 ? list[0] : undefined);
	return { tech, found: list.filter((other) => other !== tech), categories };
}
