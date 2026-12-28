import { combinations, technologies } from "virtual:catalog/combinations";
import { expect, it } from "vite-plus/test";
import counted from "../../../workbench/crawl/counts.json";
import { examples } from "../../../workbench/crawl/pages.json";
import { partners, together } from "./combinations";

const top: Record<string, number> = counted.sites.counts;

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

it("names only sites a technology's page names, and at most 10", () => {
	const named = new Set(
		Object.values(examples)
			.flat()
			.map(([host]) => host),
	);
	for (const { ids, count, sites } of combinations) {
		expect(sites.length, ids.join()).toBeLessThanOrEqual(
			Math.min(10, count / 2),
		);
		for (const [host] of sites) expect(named.has(host), host).toBe(true);
	}
});

it("reads the combinations with what was picked from that", () => {
	expect(together()).toHaveLength(combinations.length);
	expect(together("", "")).toHaveLength(combinations.length);
	const list = together("tailwind");
	expect(list.length).toBeGreaterThan(0);
	for (const { tools } of list) expect(tools[0].id).toBe("tailwind");
});

it("offers beside a technology only what it has a combination with", () => {
	for (const { id } of partners()) {
		const others = partners(id);
		expect(others.length, id).toBeGreaterThan(0);
		for (const other of others) {
			expect(other.id).not.toBe(id);
			expect(together(id, other.id).length, other.id).toBeGreaterThan(0);
		}
	}
});
