import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("Rspack from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([{ name: "Rspack", page: { jsPrefix: ["rspackChunk"] } }]);
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{ name: "OpenNext", page: { headers: { "x-opennext": "1" } } },
		{
			name: "Module Federation",
			page: { js: { "__FEDERATION__.__INSTANCES__": true } },
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{ name: "OpenNext", page: { headers: { "x-powered-by": "Next.js" } } },
		{ name: "Module Federation", page: { js: { __FEDERATION__: true } } },
		{
			name: "Module Federation",
			page: {
				js: { "__FEDERATION__.__INSTANCES__": true },
				resources: [
					"https://cdn.prod.website-files.com/63e3da3df35cd62f54751985/js/bill-com.schunk.b36de0610a35aa79.js",
				],
			},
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
