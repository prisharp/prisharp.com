import { categories } from "virtual:catalog/all";
import { expect, it } from "vite-plus/test";
import { CATEGORY_ICONS } from "./icons";
import { predict } from "./predict";
import { items } from "./search-items";

const first = (query: string) => {
	const item = predict(items, query)[0]?.tech;
	return item && [item.name, item.kind];
};

it("predicts technologies, best known first, then categories and pages", () => {
	expect(first("sh")).toEqual(["Shopify", "E-commerce"]);
	expect(first("nextjs")).toEqual(["Next.js", "App framework"]);
	expect(first("css fr")?.[0]).toBe("CSS framework");
	expect(first("privacy")).toEqual(["Privacy", "Page"]);
	expect(first("no such thing")).toBeUndefined();
});

it("leads each technology to its page, or to the list opened on it", () => {
	const url = (name: string) => items.find((item) => item.name === name)?.url;
	expect(url("React")).toBe("/technologies/react/");
	const rest = items.filter((item) => item.url.includes("?t="));
	expect(rest.length).toBeGreaterThan(0);
	expect(url("CMS")).toBe("/technologies/?category=cms");
});

it("has an icon for every category", () => {
	for (const name of categories)
		expect(CATEGORY_ICONS[name], name).toBeTruthy();
});

it("predicts the rest of a name, the full name first", () => {
	const list = [
		{ name: "Next.js App Router" },
		{ name: "Next.js" },
		{ name: "Nextra" },
		{ name: "Tailwind" },
	];
	const names = (query: string) =>
		predict(list, query).map(({ tech, rest }) => [tech.name, rest]);
	expect(names("nextjs")).toEqual([
		["Next.js", ""],
		["Next.js App Router", " App Router"],
	]);
	expect(names("next")[0]).toEqual(["Next.js App Router", ".js App Router"]);
	expect(names("Next.")).toEqual([
		["Next.js App Router", "js App Router"],
		["Next.js", "js"],
		["Nextra", null],
	]);
	expect(names("wind")).toEqual([["Tailwind", null]]);
	expect(names("  ")).toEqual([]);
});
