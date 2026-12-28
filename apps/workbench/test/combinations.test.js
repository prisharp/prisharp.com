import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { combinations, namedFor } from "../scripts/combinations.mjs";

const catalog = [
	{ id: "react", category: "UI framework" },
	{
		id: "next",
		category: "App framework",
		brand: "next",
		implies: ["react"],
	},
	{
		id: "router",
		category: "App framework",
		brand: "next",
		implies: ["next"],
	},
	{ id: "tailwind", category: "CSS framework" },
	{ id: "icons", category: "Icon set" },
	{ id: "tags", category: "Analytics" },
	{ id: "core-js", category: "JS library" },
];

/** Sites that show each list, padded with ones that show nothing. */
const sites = (...lists) => [
	...lists.flatMap(([count, ...ids]) =>
		Array.from({ length: count }, () => ids),
	),
	...Array.from({ length: 100 }, () => []),
];
const found = (list) =>
	combinations(list, catalog, 2).map(
		({ ids, count }) => `${ids.join("+")} ${count}`,
	);

test("two and three used together are counted, what the site is built on first", () => {
	assert.deepEqual(
		found(sites([3, "icons", "react", "tailwind"], [2, "react", "tailwind"])),
		["react+tailwind 5", "react+icons 3", "react+tailwind+icons 3"],
	);
});

test("what a technology always brings is not a combination, nor a part of it", () => {
	assert.deepEqual(found(sites([5, "next", "react", "router"])), []);
	assert.deepEqual(found(sites([5, "next", "react", "router", "tailwind"])), [
		"next+tailwind 5",
		"react+tailwind 5",
	]);
});

test("analytics and what nobody picks are left out", () => {
	assert.deepEqual(found(sites([5, "react", "tags", "core-js"])), []);
});

test("two that meet no more often than by chance are left out", () => {
	const everywhere = [
		...Array.from({ length: 50 }, () => ["react", "tailwind"]),
		...Array.from({ length: 50 }, () => ["tailwind"]),
	];
	assert.deepEqual(combinations(everywhere, catalog, 2), []);
});

test("a combination needs something the site is built on, and enough sites", () => {
	assert.deepEqual(found(sites([5, "icons", "tailwind"])), []);
	assert.deepEqual(found(sites([1, "react", "tailwind"])), []);
});

test("a combination names only sites that are named already, and at most half", () => {
	const site = (host, ...on) => ({ host, rank: 1, on: new Set(on) });
	const list = [
		site("private.com", "react", "tailwind"),
		site(null, "react", "tailwind"),
		site("a.com", "react", "tailwind"),
		site("react-only.com", "react"),
		site("b.com", "react", "tailwind"),
		site("c.com", "react", "tailwind"),
	];
	const named = new Set(["a.com", "b.com", "c.com", "react-only.com"]);
	assert.deepEqual(namedFor(["react", "tailwind"], list, named), [
		["a.com", 1],
		["b.com", 1],
	]);
});
