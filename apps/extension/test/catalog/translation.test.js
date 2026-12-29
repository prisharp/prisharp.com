import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "Bhashini",
			page: {
				resources: [
					"https://translation-plugin.bhashini.co.in/v3/website_translation_utility.js",
				],
			},
		},
		{
			name: "Google Translate",
			page: {
				resources: ["https://translate.google.com/translate_a/element.js"],
			},
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "Bhashini",
			page: {
				resources: [
					"https://example.com/translation-plugin.bhashini.co.in/v3/website_translation_utility.js",
				],
			},
		},
		{
			name: "Bhashini",
			page: { resources: ["https://bhashini.gov.in/assets/app.js"] },
		},
		{
			name: "Google Translate",
			page: {
				resources: [
					"https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit2",
				],
			},
		},
		{
			name: "Google Translate",
			page: {
				resources: [
					"https://example.com/translate.google.com/translate_a/element.js",
				],
			},
		},
		{
			name: "Google Translate",
			page: { resources: ["https://translate.google.com/assets/app.js"] },
		},
	];
	for (const { name, page: overrides } of cases) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(
			!found.includes(name),
			`${name} from ${JSON.stringify(overrides)}`,
		);
	}
});
