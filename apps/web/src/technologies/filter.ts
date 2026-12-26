import { pages, type Listed } from "virtual:catalog/pages";
import { slug } from "@/slug";

/** What is typed in the search, and the category picked; empty for all. */
export type Filter = { query: string; category: string };

/** The filter an address names: `?q=lazy&category=js-library`. */
export function filterOf(search: string): Filter {
	const params = new URLSearchParams(search);
	const asked = params.get("category");
	return {
		query: params.get("q") ?? "",
		category:
			pages.find((tech) => slug(tech.category) === asked)?.category ?? "",
	};
}

/** Letters and digits alone, so "nextjs" finds Next.js. */
const plain = (text: string) =>
	text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

/** The technologies of a category whose name has the text in it, in order. */
export function matching(list: Listed[], { query, category }: Filter) {
	const text = plain(query);
	return list.filter(
		(tech) =>
			(!category || tech.category === category) &&
			(query.trim() === "" || (text !== "" && plain(tech.name).includes(text))),
	);
}
