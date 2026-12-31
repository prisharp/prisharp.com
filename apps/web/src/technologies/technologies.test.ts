import { technologies } from "extension/technologies";
import { icons } from "extension/icons";
import { crawl, loadLogos, numbers, pages } from "virtual:catalog/pages";
import { categories } from "virtual:catalog/all";
import { catalog } from "virtual:catalog/evidence";
import { expect, it } from "vite-plus/test";
import counted from "../../../workbench/crawl/counts.json";
import { ABOUT } from "./about";
import { answerOf, CATEGORIES } from "./answer";
import { examples } from "./pattern";
import { filterOf, matching } from "./filter";
import { pageOf } from "./head";
import { TALL_PICTURE, placed, WIDE_PICTURE } from "./prism/place";
import { partsOf } from "./strips/strip";
import { linesOf } from "./traces";

// every page's own part, loaded once
const loaded = Object.fromEntries(
	await Promise.all(
		pages.map(async ({ id }) => [id, await numbers[id]()] as const),
	),
);

it("gives a page to every technology on 20 top sites, most used first", () => {
	const ids = technologies.map((tech) => tech.id);
	for (const id of Object.keys(ABOUT)) expect(ids).toContain(id);
	expect(pages).toHaveLength(Object.keys(ABOUT).length);
	const used = Object.entries(counted.sites.counts)
		.filter(([, count]) => count >= 20)
		.map(([id]) => id);
	expect(used.filter((id) => !Object.hasOwn(ABOUT, id))).toEqual([]);
	const counts = pages.map((tech) => tech.top);
	expect(counts).toEqual([...counts].sort((a, b) => b - a));
});

it("counts no more sites than opened, and at least one", async () => {
	for (const tech of pages) {
		expect(tech.top, tech.name).toBeGreaterThan(0);
		expect(tech.top, tech.name).toBeLessThanOrEqual(crawl.sites.opened);
		const { detail } = loaded[tech.id];
		expect(detail.small, tech.name).toBeLessThanOrEqual(crawl.sample.opened);
	}
});

it("has the logo of each one that has a logo", async () => {
	const logos = await loadLogos();
	for (const tech of pages) {
		const icon = tech.icon ?? tech.id;
		if (!(icon in icons)) continue;
		expect(logos[icon], tech.name).toBeTruthy();
	}
});

it("finds a page by its address, and marks it in the whole list", () => {
	expect(pageOf("/technologies/react/")?.name).toBe("React");
	expect(pageOf("/technologies/react/index.html")?.name).toBe("React");
	expect(pageOf("/technologies/react")?.name).toBe("React");
	expect(pageOf("/technologies/")).toBeUndefined();
	expect(pageOf("/technologies")).toBeUndefined();
	expect(pageOf("/technologies/nothing/")).toBeUndefined();
	expect(pageOf("/technologies/next-js/")?.id).toBe("nextjs");
	expect(new Set(pages.map((tech) => tech.path)).size).toBe(pages.length);
	expect(
		catalog
			.filter((tech) => tech.page)
			.map((tech) => tech.id)
			.sort(),
	).toEqual(Object.keys(ABOUT).sort());
});

it("filters the list by name and category, as an address says", () => {
	const names = (search: string) =>
		matching(pages, filterOf(search)).map((tech) => tech.name);
	expect(names("")).toHaveLength(pages.length);
	expect(names("?q=nextjs")).toContain("Next.js");
	expect(names("?q=NEXT.js")).toContain("Next.js");
	expect(names("?category=ui-framework")).toContain("React");
	expect(names("?category=ui-framework")).not.toContain("jQuery");
	expect(names("?q=vue&category=ui-framework")).toEqual(["Vue"]);
	expect(names("?q=---")).toEqual([]);
	expect(names("?category=nothing")).toHaveLength(pages.length);
});

it("answers with one technology, one category, or what has the name", () => {
	const asked = (search: string) => answerOf(filterOf(search));
	expect(asked("?q=nextjs").tech?.name).toBe("Next.js");
	expect(asked("?q=react").tech?.name).toBe("React");
	expect(asked("?q=react").found.length).toBeGreaterThan(0);
	expect(asked("?q=cms").one?.list[0].name).toBe("WordPress");
	expect(asked("?q=cookie%20consent").one?.name).toBe("Cookie consent");
	expect(asked("?category=ui-framework").one?.name).toBe("UI framework");
	expect(asked("?q=cook").categories.map(({ name }) => name)).toEqual([
		"Cookie consent",
	]);
	expect(asked("?q=---")).toEqual({ found: [], categories: [] });
	expect(asked("")).toEqual({ found: [], categories: [] });
	expect(CATEGORIES.flatMap(({ list }) => list)).toHaveLength(pages.length);
});

it("splits a strip by use, and writes a name only where it has room", () => {
	const letters = (text: string, size: number) => text.length * size * 0.6;
	for (const { name, list } of CATEGORIES) {
		for (const width of [320, 1096]) {
			const parts = partsOf(list, width, width < 768, undefined, letters);
			for (const [at, { from, fit, tech }] of parts.entries()) {
				const wide = (parts[at + 1]?.from ?? width) - from;
				if (fit === "name")
					expect(wide, `${tech.name} in ${name}`).toBeGreaterThan(
						letters(tech.name, width < 768 ? 13 : 15),
					);
			}
			const last = list[list.length - 1];
			expect(partsOf(list, width, width < 768, last, letters).at(-1)?.fit).toBe(
				"name",
			);
		}
	}
});

it("lays up to three traces of every page on the light", () => {
	for (const tech of pages) {
		const { evidence } = loaded[tech.id].detail;
		const lines = linesOf(evidence.map(({ text }) => text));
		expect(lines.length, tech.name).toBeGreaterThan(0);
		expect(lines.length, tech.name).toBeLessThanOrEqual(3);
		for (const camera of [WIDE_PICTURE, TALL_PICTURE]) {
			for (const place of placed(camera, lines, camera.width)) {
				expect(place, tech.name).not.toContain("NaN");
			}
		}
	}
	expect(linesOf(["https://a.com/x.js", "//a.com/x.js", "id…"])).toEqual([
		"a.com/x.js",
	]);
	// what's between is kept, and one too long is last
	expect(linesOf(["b".repeat(60), "a.com/…/x.js"])).toEqual([
		"a.com/…/x.js",
		`${"b".repeat(43)}…`,
	]);
});

it("writes a fingerprint as the text it matches", () => {
	expect(examples(/^https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\//)).toEqual([
		"https://cdnjs.cloudflare.com/ajax/libs/",
	]);
	expect(examples(/tailwindcss v([\d.]+)/)).toEqual(["tailwindcss v…"]);
	expect(examples(/a\.(?:com|net)\/x(?:\.min)?\.js(?:\?|$)|b\.js/)).toEqual([
		"a.com/x.js",
		"b.js",
	]);
});

it("shows no pattern as code, and the value a header is matched by", async () => {
	for (const tech of pages) {
		const { detail } = loaded[tech.id];
		for (const { kind, text } of detail.evidence) {
			if (["Resource", "Script", "Stylesheet", "HTML", "Header"].includes(kind))
				expect(text, tech.name).not.toMatch(/\(\?|\\|\+\)|\]\*|\]\+/);
		}
	}
	const traces = (id: string) =>
		loaded[id].detail.evidence.map(({ text }) => text);
	expect(traces("nginx")).toEqual(["server: nginx"]);
	expect(traces("nextjs")).toContain("x-powered-by: next.js");
	expect(traces("cloudflare")).toContain("cf-ray");
});

it("lists every technology Prisharp detects, in a category it groups by", () => {
	expect(catalog.map((tech) => tech.id)).toEqual(
		technologies.map((tech) => tech.id),
	);
	for (const tech of catalog) {
		expect(categories, tech.name).toContain(tech.category);
	}
});

it("shows all of a technology's evidence, not only three", () => {
	expect(catalog.some((tech) => tech.evidence.length > 3)).toBe(true);
	expect(catalog.some((tech) => tech.evidence.some((line) => line.weak))).toBe(
		true,
	);
});
