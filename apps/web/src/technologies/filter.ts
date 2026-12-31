import { categoryCounts } from "virtual:catalog";
import { slug } from "@/slug";

/** What is typed in the search, and the category picked; empty for all. */
export type Filter = { query: string; category: string };

/** The filter an address names: `?q=lazy&category=js-library`. */
export function filterOf(search: string): Filter {
	const params = new URLSearchParams(search);
	const asked = params.get("category");
	return {
		query: params.get("q") ?? "",
		category: categoryCounts.find(([name]) => slug(name) === asked)?.[0] ?? "",
	};
}

/** Letters and digits alone, so "nextjs" finds Next.js. */
export const plain = (text: string) =>
	text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

/** The technologies of a category whose name has the text in it, in order. */
export function matching<T extends { name: string; category: string }>(
	list: T[],
	{ query, category }: Filter,
) {
	const text = plain(query);
	return list.filter(
		(tech) =>
			(!category || tech.category === category) &&
			(query.trim() === "" || (text !== "" && plain(tech.name).includes(text))),
	);
}
