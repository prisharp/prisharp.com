// Writes how many technologies Prisharp detects, and in how many categories,
// into the repository's README between the technologies markers, from
// src/catalog. The full list lives on prisharp.com. A test fails when the two
// drift, so run `pnpm readme` after adding a technology.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { categories, technologies } from "../src/catalog/catalog.js";

export const README = fileURLToPath(
	new URL("../../../README.md", import.meta.url),
);

const START = "<!-- technologies:start -->";
const END = "<!-- technologies:end -->";

const DOCS = "https://prisharp.com/docs/technologies/";

export function list() {
	const used = new Set(technologies.map((tech) => tech.category));
	const count = categories.filter((category) => used.has(category)).length;

	return [
		START,
		"",
		`Prisharp detects ${technologies.length} technologies in ${count} categories. See them all on [prisharp.com](${DOCS}).`,
		"",
		END,
	].join("\n");
}

export function render(readme) {
	const start = readme.indexOf(START);
	const end = readme.indexOf(END);
	if (start < 0 || end < 0) throw new Error(`README needs ${START} and ${END}`);
	return readme.slice(0, start) + list() + readme.slice(end + END.length);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	writeFileSync(README, render(readFileSync(README, "utf8")));
}
