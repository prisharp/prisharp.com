import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("ip-api, from the lookup a page makes", () => {
	finds([
		{
			name: "ip-api",
			page: { resources: ["https://pro.ip-api.com/json?key=abc123"] },
		},
		{ name: "ip-api", page: { resources: ["http://ip-api.com/json/"] } },
	]);
});

test("ip-api is not found from its own site", () => {
	const found = names(
		detect(
			page({ resources: ["https://ip-api.com/docs/api:json"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("ip-api"), found.join(", "));
});

test("2 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{ name: "ipapi", page: { resources: ["https://ipapi.co/json/"] } },
		{
			name: "GeoJS",
			page: { resources: ["https://get.geojs.io/v1/ip/geo.json"] },
		},
	]);
});

test("Appwrite, from its SDK, its cloud and its hosting", () => {
	finds([
		{
			// as its SDK is minified, on a site with a server of its own
			name: "Appwrite",
			page: {
				script: scripts(
					'o={"X-Appwrite-Project":this.client.config.project,accept:"application/json"}',
				),
			},
		},
		{
			// as on traderscheme.com
			name: "Appwrite",
			page: {
				script: scripts(
					'new o.KU().setEndpoint("https://cloud.appwrite.io/v1").setProject("65f")',
				),
			},
		},
		{
			name: "Appwrite",
			page: { resources: ["https://fra.cloud.appwrite.io/v1/account"] },
		},
		{ name: "Appwrite", page: { url: "https://shop.appwrite.network/" } },
	]);
});

test("Appwrite is not found from its name alone", () => {
	// the list of domain endings many sites ship, a link to it and its logo
	const script = scripts(
		"gle:a,global:[1,{appwrite:o}],globo:a",
		'var WebAppWriteAccessRequested=false;a={src:"/logos/logo--appwrite-ent.svg"}',
	);
	const found = names(
		detect(
			page({
				script,
				url: "https://example.com/appwrite.network/",
				resources: ["https://appwrite.io/images/logo.svg"],
				html: '<a href="https://cloud.appwrite.io/v1/">Appwrite</a>',
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Appwrite"), found.join(", "));
});
