import { crawl, stacks, technologies } from "virtual:catalog/trends";
import { expect, it } from "vite-plus/test";
import counted from "../../../workbench/crawl/counts.json";
import {
	between,
	byId,
	CATEGORIES,
	inOrder,
	LINES,
	ranked,
	SHARES,
	startOf,
	toggled,
	type Sites,
} from "./trends";

const top: Record<string, number> = counted.sites.counts;
const small: Record<string, number> = counted.sample.counts;
const LISTS = Object.keys(SHARES) as Sites[];

it("lists each technology on 1 in 100 sites of either list, as counted", () => {
	const listed = ranked("popular");
	expect(listed.map((tech) => tech.id).sort()).toEqual(
		[...new Set([...Object.keys(top), ...Object.keys(small)])]
			.filter(
				(id) =>
					(top[id] ?? 0) >= crawl.sites.opened / 100 ||
					(small[id] ?? 0) >= crawl.sample.opened / 100,
			)
			.sort(),
	);
	for (const tech of listed) {
		expect(tech.top, tech.name).toBe(top[tech.id] ?? 0);
		expect(tech.small, tech.name).toBe(small[tech.id] ?? 0);
	}
});

it("puts either list's most used first, and leaves one category", () => {
	for (const sites of LISTS) {
		const values = ranked(sites).map(SHARES[sites]);
		expect(values, sites).toEqual([...values].sort((a, b) => b - a));
		expect(values[0]).toBeLessThanOrEqual(1);
	}
	for (const category of CATEGORIES) {
		const list = ranked("smaller", category);
		expect(list.length, category).toBeGreaterThan(0);
		for (const tech of list) expect(tech.category).toBe(category);
	}
});

it("starts the graph with technologies it can draw, as many as it takes", () => {
	for (const category of ["", ...CATEGORIES]) {
		const start = startOf(category);
		expect(start.length, category).toBeLessThanOrEqual(LINES);
		for (const { name, values } of start) {
			expect(values.length, name).toBe(byId.get("react")?.values.length);
		}
		expect(start).toEqual(inOrder(start));
	}
});

it("compares up to six, and never none", () => {
	const list = ranked("popular");
	const one = toggled([], list[0]);
	expect(toggled(one, list[0])).toEqual(one);
	const two = toggled(one, list[1]);
	expect(toggled(two, list[0])).toEqual([list[1]]);
	const full = list.slice(0, LINES);
	expect(toggled(full, list[LINES])).toEqual(list.slice(1, LINES + 1));
});

it("picks a run either way, up to six from where it starts", () => {
	const list = ranked("popular").filter((tech) => tech.values.length > 0);
	expect(between(list, list[1], list[3])).toEqual(list.slice(1, 4));
	expect(between(list, list[3], list[1])).toEqual(
		list.slice(1, 4).toReversed(),
	);
	expect(between(list, list[2], list[2])).toEqual([list[2]]);
	expect(between(list, list[1], list[11])).toEqual(list.slice(1, 1 + LINES));
	expect(between(list, list[11], list[1])).toEqual(
		list.slice(12 - LINES, 12).toReversed(),
	);
});

it("counts no stack on more sites than any one of its technologies", () => {
	const ids = new Set(technologies.map((tech) => tech.id));
	expect(stacks.length).toBeGreaterThan(0);
	for (const { ids: used, count } of stacks) {
		for (const id of used) {
			expect(ids.has(id), id).toBe(true);
			expect(count, used.join()).toBeLessThanOrEqual(top[id]);
		}
	}
});
