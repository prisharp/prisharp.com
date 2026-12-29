import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "Flip-Pay",
			page: { resources: ["https://cdn.flip-pay.com/flip-pay.js"] },
		},
		{
			name: "MonetizationOS",
			page: { resources: ["https://assets.monetizationos.com/browser/v1.js"] },
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "Flip-Pay",
			page: { resources: ["https://example.com/cdn.flip-pay.com/flip-pay.js"] },
		},
		{
			name: "Flip-Pay",
			page: { resources: ["https://www.flip-pay.com/assets/app.js"] },
		},
		{
			name: "MonetizationOS",
			page: {
				resources: [
					"https://example.com/assets.monetizationos.com/browser/v1.js",
				],
			},
		},
		{
			name: "MonetizationOS",
			page: { resources: ["https://monetizationos.com/assets/app.js"] },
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
