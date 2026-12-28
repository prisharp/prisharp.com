import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { names, page, finds } from "../helpers.js";

test("OutSystems, from its runtime scripts", () => {
	const resources = [
		"https://app.example.com/MyApp/scripts/OutSystemsReactView.js?abc",
	];
	assert.deepEqual(names(detect(page({ resources }), technologies)), [
		"OutSystems",
	]);
});

test("Tilda from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Tilda",
			page: { resources: ["https://static.tildacdn.com/img/tildafavicon.ico"] },
		},
	]);
});

test("PageFly, from the global its Shopify app sets", () => {
	finds([{ name: "PageFly", page: { js: { PAGEFLY: true } } }]);
});

test("PageFly's logo on another site is not PageFly", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://cdn.prod.website-files.com/5ffa9cb4/6846be94_pagefly-logo.svg",
				],
				js: {},
			}),
			technologies,
		),
	);
	for (const name of ["PageFly"]) assert.ok(!found.includes(name), name);
});
