import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vite-plus/test";
import { PAGES, render } from "../../scripts/pages.mjs";
import { technologies } from "../../src/catalog/catalog.js";
import { linkOf } from "../../src/popup/link.js";

const link = (id) => linkOf(technologies.find((tech) => tech.id === id));

test("a technology with a page on prisharp.com links to it", () => {
	assert.equal(link("react"), "https://prisharp.com/technologies/react/");
	assert.equal(link("nextjs"), "https://prisharp.com/technologies/next-js/");
});

test("one with no page links to its official website", () => {
	for (const id of ["appwrite", "constructor"]) {
		const { website } = technologies.find((tech) => tech.id === id);
		assert.equal(link(id), website);
	}
});

test("pages.js is what pnpm catalog writes from the website's list", () => {
	assert.equal(readFileSync(PAGES, "utf8"), render(), "run pnpm catalog");
});
