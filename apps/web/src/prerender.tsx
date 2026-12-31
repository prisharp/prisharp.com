// What each page says, as HTML and text, for scripts/prerender.ts to write into
// the built site. It is built on its own, for Node, after the site.
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { categoryCounts, count } from "virtual:catalog";
import { catalog } from "virtual:catalog/all";
import { crawl, pages } from "virtual:catalog/pages";
import { page as home } from "./main";
import { page as media } from "./media";
import { page as privacy } from "./privacy";
import { page as stacks } from "./stacks/main";
import { page as trends } from "./trends/main";
import { INDEX, pageOf, titleOf } from "./technologies/head";
import { draw, load } from "./technologies/main";
import { placed, TEXT_SIZE, WIDE_PICTURE } from "./technologies/prism/place";
import { linesOf } from "./technologies/traces";
import { number, share } from "./technologies/words";

const PAGES: Record<string, ReactNode> = {
	"/": home,
	"/privacy/": privacy,
	"/trends/": trends,
	"/stacks/": stacks,
	"/media/": media,
	[INDEX]: draw(await load()),
	...Object.fromEntries(
		await Promise.all(
			pages.map(
				async (tech) => [tech.path, draw(await load(tech.id))] as const,
			),
		),
	),
};

/** Every public page's path. */
export const paths = Object.keys(PAGES);

/** A page's HTML, as a narrow browser first draws it. */
export function html(path: string) {
	Object.assign(globalThis, {
		location: {
			pathname: path,
			hash: "",
			search: "",
			origin: "https://prisharp.com",
		},
		matchMedia: () => ({ matches: false }),
	});
	return renderToStaticMarkup(PAGES[path]);
}

/**
 * What a technology's page puts in the head of the HTML all of them are
 * written from; none for a page with HTML of its own.
 */
export function head(path: string) {
	const tech = pageOf(path);
	if (!tech) return undefined;
	return {
		from: INDEX,
		title: titleOf(tech),
		description: `${tech.name} shows on ${number(tech.top)} of ${number(crawl.sites.opened)} top sites, or ${share(tech.top, crawl.sites.opened)}. What it is, and the traces that tell a site uses it.`,
	};
}

/**
 * What the picture a technology's page is shared with says, for one that shows
 * this much of the prism's own; none for the other pages.
 */
export async function shared(path: string, shown: number) {
	const tech = pageOf(path);
	if (!tech) return undefined;
	const { logos, detail } = await load(tech.id);
	const lines = linesOf(detail?.evidence.map(({ text }) => text) ?? []);
	const places = placed(WIDE_PICTURE, lines, shown);
	const icon = tech.icon ?? tech.id;
	return {
		name: tech.name,
		category: tech.category,
		color: tech.color,
		logo: logos[`${icon}-dark`] ?? logos[icon],
		code: lines.map((text, index) => ({ text, place: places[index] })),
		size: TEXT_SIZE,
	};
}

/** That picture in words. */
export const pictured = (path: string) => {
	const tech = pageOf(path);
	return tech
		? `${tech.name}, ${tech.category}, over a glass prism with code that gives it away lying in its light.`
		: "";
};

/** llms.txt: what Prisharp is, its pages, and every technology by category. */
export const llms = () =>
	[
		"# Prisharp",
		"",
		`> A free browser extension for Chrome and Edge that shows what a site is built with. It detects ${count} technologies and shows the evidence it found for each.`,
		"",
		"## Pages",
		"",
		"- [Home](https://prisharp.com/): what Prisharp does and how to add it",
		`- [Technologies](https://prisharp.com${INDEX}): how many sites use the most used ones, and a search through everything it detects`,
		"- [Trends](https://prisharp.com/trends/): what popular sites and smaller ones use",
		"- [Stacks](https://prisharp.com/stacks/): which technologies popular sites use together, and how many use each stack",
		"- [Privacy](https://prisharp.com/privacy/): what it reads, and what leaves the browser",
		"",
		"## How many sites use a technology",
		"",
		`Counted on ${number(crawl.sites.opened)} sites. They are the ones that showed their page, of ${number(crawl.sites.sites)} visited from the top 10,000 of the Tranco list. Adult, betting, piracy and scam sites are left out. The visits were ${crawl.sites.from === crawl.sites.to ? `on ${crawl.sites.to}` : `from ${crawl.sites.from} to ${crawl.sites.to}`}. Only the home page was read.`,
		"",
		...pages.map(
			(tech) =>
				`- [${tech.name}](https://prisharp.com${tech.path}): ${number(tech.top)} sites, ${share(tech.top, crawl.sites.opened)}`,
		),
		"",
		"## Technologies",
		"",
		...[...categoryCounts]
			.sort(([a], [b]) => a.localeCompare(b, "en", { sensitivity: "base" }))
			.map(
				([category]) =>
					`- ${category}: ${catalog
						.filter((tech) => tech.category === category)
						.map((tech) => tech.name)
						.join(", ")}`,
			),
		"",
	].join("\n");
