import { stacks, technologies } from "virtual:catalog/stacks";
import { expect, it } from "vite-plus/test";
import counted from "../../../workbench/crawl/counts.json";
import { examples } from "../../../workbench/crawl/pages.json";
import { PARTS, STACKS, stackOf, stacksWith } from "./stacks";

const top: Record<string, number> = counted.sites.counts;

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

it("names only sites a technology's page names, and at most 10", () => {
	const named = new Set(
		Object.values(examples)
			.flat()
			.map(([host]) => host),
	);
	for (const { ids, count, sites } of stacks) {
		expect(sites.length, ids.join()).toBeLessThanOrEqual(
			Math.min(10, count / 2),
		);
		for (const host of sites) expect(named.has(host), host).toBe(true);
	}
});

it("offers only technologies that are in a stack, and lists those stacks", () => {
	expect(stacksWith()).toHaveLength(stacks.length);
	for (const { id } of PARTS) {
		const list = stacksWith(id);
		expect(list.length, id).toBeGreaterThan(0);
		for (const { tools } of list) {
			expect(tools.map((tech) => tech.id)).toContain(id);
		}
	}
});

it("opens the stack an address names, else the first", () => {
	for (const stack of STACKS) expect(stackOf(`#${stack.key}`)).toBe(stack);
	expect(stackOf("")).toBe(STACKS[0]);
	expect(stackOf("#nothing")).toBe(STACKS[0]);
});

it("can draw every technology of a stack", () => {
	for (const { key, tools } of STACKS) {
		for (const { values } of tools) {
			expect(values.length, key).toBeGreaterThan(0);
		}
	}
});
