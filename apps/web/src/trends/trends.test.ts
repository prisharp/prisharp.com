import { combinations, crawl, technologies } from "virtual:catalog/trends";
import { expect, it } from "vite-plus/test";
import counted from "../../../workbench/crawl/counts.json";
import {
	CATEGORIES,
	FIRST,
	MOST,
	ORDERS,
	ranked,
	smallShare,
	together,
	topShare,
} from "./trends";

const top: Record<string, number> = counted.sites.counts;
const small: Record<string, number> = counted.sample.counts;

it("lists each technology on 1 in 100 sites of either list, as counted", () => {
	const listed = ranked(FIRST);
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
		expect(topShare(tech), tech.name).toBeLessThanOrEqual(MOST);
		expect(smallShare(tech), tech.name).toBeLessThanOrEqual(MOST);
	}
});

it("puts the list in each order, and leaves one category", () => {
	for (const [name, by] of Object.entries(ORDERS)) {
		const values = ranked(name).map(by);
		expect(values, name).toEqual([...values].sort((a, b) => b - a));
	}
	for (const category of CATEGORIES) {
		const list = ranked(FIRST, category);
		expect(list.length, category).toBeGreaterThan(0);
		for (const tech of list) expect(tech.category).toBe(category);
	}
});

it("counts no combination on more sites than any one of its technologies", () => {
	const ids = new Set(technologies.map((tech) => tech.id));
	expect(combinations.length).toBeGreaterThan(0);
	for (const { ids: used, count } of combinations) {
		for (const id of used) {
			expect(ids.has(id), id).toBe(true);
			expect(count, used.join()).toBeLessThanOrEqual(top[id]);
		}
	}
});

it("reads the combinations with one technology from that one", () => {
	const list = together("tailwind");
	expect(list.length).toBeGreaterThan(0);
	for (const { tools } of list) expect(tools[0].id).toBe("tailwind");
	expect(together()).toHaveLength(combinations.length);
});
