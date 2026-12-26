import { crawl, numbers as loaders, pages } from "virtual:catalog/pages";
import { expect, it } from "vite-plus/test";
import { COMPANIES } from "./companies";
import {
	examples,
	MOST_EXAMPLES,
	named,
	nearest,
	numbers,
	pagesOf,
	read,
	type Shown,
} from "./numbers";
import { reportOf } from "./report";
import * as words from "./words";

// every page's own part, loaded once
const loaded = Object.fromEntries(
	await Promise.all(
		pages.map(async ({ id }) => [id, await loaders[id]()] as const),
	),
);

const LIST = [
	{ id: "react", category: "UI framework" },
	{ id: "vue", category: "UI framework" },
	{ id: "nextjs", category: "App framework", implies: ["react"] },
	{ id: "router", category: "App framework", implies: ["nextjs"] },
	{ id: "tags", category: "Ads & tags" },
];
const ids = LIST.map((tech) => tech.id);
const on = (...names: string[]) => names.map((name) => ids.indexOf(name));
const SHOWN: Shown = {
	technologies: ids,
	sites: [
		["a.com", "com", 1, on("react", "nextjs", "router", "tags")],
		["b.com", "com", 2, on("react", "nextjs", "tags")],
		[null, "org", 3, on("react", "tags")],
		["d.org", "org", 4, on("vue")],
	],
};
const sites = read(SHOWN);

it("counts a technology's sites, its place and what is built on it", () => {
	const page = numbers("react", sites, LIST);
	expect([page.total, page.count, page.place]).toEqual([4, 3, 1]);
	expect(page.split).toEqual([
		{ id: "router", kind: "with", count: 1 },
		{ id: "nextjs", kind: "other", count: 1 },
		{ id: "nextjs", kind: "not", count: 1 },
	]);
	// what is built on it is shown there, not among the tools beside it
	expect(page.also).toEqual([{ id: "tags", count: 3 }]);
});

it("gives a part of another no place of its own", () => {
	const page = numbers("router", sites, LIST);
	expect(page.place).toBeUndefined();
	expect(page.part).toEqual({ of: "nextjs", count: 2 });
});

it("names the most visited sites, never more than half or than ten", () => {
	const shows = (count: number, unnamed = 0) =>
		read({
			technologies: ["react"],
			sites: Array.from({ length: count }, (_, at) => [
				at < unnamed ? null : `${at}.com`,
				"com",
				at + 1,
				[0],
			]),
		});
	expect(examples("react", shows(40))).toHaveLength(MOST_EXAMPLES);
	expect(examples("react", shows(8))).toHaveLength(4);
	expect(examples("react", shows(1))).toEqual([]);
	// a site that isn't named is counted, and left out of the names
	expect(examples("react", shows(4, 1))).toEqual([
		["1.com", 2],
		["2.com", 3],
	]);
});

it("keeps examples for each line of a page's chart", () => {
	const { pages, examples } = pagesOf(["react"], sites, LIST, []);
	expect(Object.keys(pages)).toEqual(["react"]);
	expect(Object.keys(examples)).toEqual(["react", "vue"]);
	expect(examples.react).toEqual([["a.com", 1]]);
});

it("says how many without saying more than the numbers", () => {
	expect(words.many(0.96)).toBe("Almost every");
	expect(words.many(0.51)).toBe("Most");
	expect(words.many(0.5)).toBe("Loads of");
	expect(words.percent(1, 1000)).toBe("0.1%");
	expect(words.percent(1, 10_000)).toBe("<0.1%");
	expect(words.percent(96, 10_000)).toBe("1%");
	expect(words.percent(0, 1000)).toBe("0%");
	expect(words.sitesOf(1)).toBe("1 site");
});

it("writes the headings of every page from its own numbers", async () => {
	for (const tech of pages) {
		const { detail, page } = loaded[tech.id];
		const name = (id: string) => page.tools[id].name;
		expect(words.called(tech.category), tech.category).toBe(true);
		expect(page.count, tech.name).toBe(tech.top);
		for (const id of named(page)) expect(page.tools[id], id).toBeTruthy();
		const known = page.known.map((host) => COMPANIES[host]);
		const headings = [
			words.ranking(tech, page, name),
			...(page.examples[tech.id].length > 0
				? [
						words.first(
							tech,
							page,
							known,
							page.examples[tech.id].map(([host]) => host),
						),
					]
				: []),
			words.sizes(
				tech,
				[page.count, page.total],
				[detail.small, crawl.sample.opened],
			),
			words.endings(tech, page),
			words.also(tech, page, name),
			...(page.split ? [words.split(tech, page, name)] : []),
		];
		for (const { title, mark } of headings) {
			expect(title).not.toMatch(/undefined|NaN|(?<!1)[123]th /);
			for (const part of mark) expect(title).toContain(part);
		}
		if (page.split) {
			const sum = page.split.reduce((all, part) => all + part.count, 0);
			expect(sum, tech.name).toBe(page.count);
		}
	}
});

it("has examples for every line of every page's chart", async () => {
	for (const tech of pages) {
		const { page } = loaded[tech.id];
		for (const { id, count } of page.peers) {
			expect(page.examples[id].length, id).toBeLessThanOrEqual(count / 2);
		}
	}
});

it("claims nothing from a handful of sites", () => {
	const tech = { name: "Rare", category: "Maps" };
	const page = numbers("vue", sites, LIST);
	expect(words.endings(tech, page).title).toContain("by domain");
	expect(words.sizes(tech, [20, 7000], [1, 800]).title).toContain("on big");
	expect(words.sizes(tech, [700, 7000], [20, 800]).title).toContain("more");
	const place = (place: number) =>
		words.ranking(tech, { ...page, place }, (id) => id).title;
	expect(place(1)).toContain("Rare is the most used");
	expect(
		words.ranking(tech, { ...page, place: 1, count: 100 }, (id) => id).title,
	).toContain("most people use");
	expect(place(2)).toContain("second most");
	expect(place(21)).toContain("21st most");
	expect(place(42)).toContain("42nd most");
	expect(place(12)).toContain("12th most");
	const first = (hosts: string[]) => words.first(tech, page, [], hosts).title;
	expect(first(["a.com"])).toBe("a.com uses Rare");
	expect(first(["a.com", "b.com"])).toBe("a.com and b.com use Rare");
});

it("leads to the closest of its category, or of all when it's alone", () => {
	const list = Array.from({ length: 20 }, (_, at) => ({
		id: `${at}`,
		category: at === 19 ? "Maps" : "CDN",
	}));
	const near = (id: string) =>
		nearest(id, list).list.map((one) => Number(one.id));
	expect(near("0")).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
	expect(near("9")).toEqual([5, 6, 7, 8, 10, 11, 12, 13]);
	expect(near("18")).toEqual([10, 11, 12, 13, 14, 15, 16, 17]);
	expect(nearest("9", list).more).toBe(10);
	expect(nearest("19", list).alike).toBe(false);
	expect(near("19")).toHaveLength(8);
});

it("fills the technology in on the report form", () => {
	expect(reportOf("Next.js")).toContain("template=wrong.yml");
	expect(reportOf("Next.js")).toContain("technology=Next.js");
});
