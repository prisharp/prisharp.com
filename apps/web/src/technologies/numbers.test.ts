import { numbers as loaders, pages } from "virtual:catalog/pages";
import { expect, it } from "vite-plus/test";
import {
	examples,
	MOST_EXAMPLES,
	numbers,
	pagesOf,
	read,
	type Shown,
} from "./numbers";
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

it("writes shares and counts", () => {
	expect(words.percent(1, 1000)).toBe("0.1%");
	expect(words.percent(1, 10_000)).toBe("<0.1%");
	expect(words.percent(96, 10_000)).toBe("1%");
	expect(words.percent(0, 1000)).toBe("0%");
	expect(words.share(1952, 7888)).toBe("24.7%");
	expect(words.share(3, 7379)).toBe("<0.1%");
	expect(words.sitesOf(1)).toBe("1 site");
	expect(words.sitesOf(1952)).toBe("1,952 sites");
	expect(words.listOf(["React", "Vue", "Svelte"])).toBe(
		"React, Vue and Svelte",
	);
	expect(words.day("2026-12-13")).toBe("December 13, 2026");
});

it("counts each page's sites as its list does", () => {
	for (const tech of pages) {
		const { page } = loaded[tech.id];
		expect(page.count, tech.name).toBe(tech.top);
		expect(page.sites.length, tech.name).toBeLessThanOrEqual(
			Math.min(MOST_EXAMPLES, page.count / 2),
		);
	}
});

it("draws each page's graph from technologies with a page, its own first", () => {
	const ids = new Set(pages.map((tech) => tech.id));
	const points = loaded.react.page.lines[0].values.length;
	for (const tech of pages) {
		const { lines, also } = loaded[tech.id].page;
		expect(lines[0].id).toBe(tech.id);
		expect(lines.length, tech.name).toBeLessThanOrEqual(5);
		for (const { id, values } of lines) {
			expect(ids.has(id), id).toBe(true);
			expect(values, id).toHaveLength(points);
			expect(Math.max(...values), id).toBeLessThanOrEqual(100);
		}
		for (const { id } of also) expect(ids.has(id), id).toBe(true);
	}
});
