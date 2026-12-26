import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vite-plus/test";
import { technologies } from "extension/technologies";
import { hostOf, registrable, verdict } from "../scripts/candidates.mjs";

const live = JSON.parse(
	readFileSync(new URL("../crawl/live.json", import.meta.url), "utf8"),
);

test("a technology added from live sites has 2, with the date and the evidence", () => {
	for (const [id, { date, sites }] of Object.entries(live)) {
		const tech = technologies.find((one) => one.id === id);
		assert.ok(tech, `${id} is not in the catalog`);
		assert.match(date, /^\d{4}-\d{2}-\d{2}$/, id);
		const hosts = new Set(sites.map((site) => hostOf(site.url)));
		assert.ok(hosts.size >= 2, `${id}: ${hosts.size} site`);
		assert.ok(hosts.size <= 10, `${id}: ${hosts.size} sites`);
		for (const { url, evidence } of sites) {
			assert.notEqual(
				registrable(hostOf(url)),
				registrable(hostOf(tech.website)),
				`${id}: ${url} is its own site`,
			);
			assert.ok(evidence, `${id}: ${url} has no evidence`);
		}
	}
});

test("live sites count when the saved ones are too few", () => {
	const tech = {
		id: "rare",
		name: "Rare",
		website: "https://rare.dev",
		category: "JS library",
		signals: [{ js: "Rare" }],
	};
	const sites = [{ url: "https://a.com" }, { url: "https://b.com" }];
	assert.equal(verdict(tech, [], technologies).pass, false);
	assert.equal(verdict(tech, [], technologies, sites.slice(1)).pass, false);
	assert.equal(verdict(tech, [], technologies, sites).pass, true);
});
