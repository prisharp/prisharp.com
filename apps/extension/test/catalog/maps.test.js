import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("MapLibre GL, from the box it draws in, its file or its banner", () => {
	finds([
		{ name: "MapLibre GL", page: { dom: { ".maplibregl-map|": true } } },
		{
			name: "MapLibre GL",
			version: "6.20.0",
			page: {
				resources: [
					"https://unpkg.com/maplibre-gl@6.20.0/dist/maplibre-gl.mjs",
				],
			},
		},
		{
			name: "MapLibre GL",
			version: "6.20.0",
			page: {
				script: scripts(
					"/**\n* MapLibre GL JS\n* @license 3-Clause BSD. Full text of license: https://github.com/maplibre/maplibre-gl-js/blob/v6.20.0/LICENSE.txt\n*/",
				),
			},
		},
	]);
	// Mapbox GL, which MapLibre forked from, and its tiles on a page without it
	const found = names(
		detect(
			page({
				dom: { ".mapboxgl-map|": true },
				resources: ["https://demotiles.maplibre.org/style.json"],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Mapbox"));
	assert.ok(!found.some((one) => one.startsWith("MapLibre")));
});

test("HERE Maps, from its Maps API for JavaScript, with the version", () => {
	finds([
		{
			name: "HERE Maps",
			version: "3.1",
			page: { resources: ["https://js.api.here.com/v3/3.1/mapsjs-ui.css"] },
		},
		{
			name: "HERE Maps",
			version: "3.1",
			page: { resources: ["https://js.api.here.com/v3/3.1/mapsjs-core.js"] },
		},
	]);
	// HERE's own site
	const found = names(
		detect(
			page({
				resources: ["https://www.here.com/sites/default/files/logo.svg"],
			}),
			technologies,
		),
	);
	assert.ok(!found.some((name) => name.startsWith("HERE Maps")));
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "ArcGIS Maps SDK for JavaScript",
			page: {
				resources: ["https://js.arcgis.com/4.31/esri/themes/light/main.css"],
			},
		},
		{
			name: "ArcGIS Maps SDK for JavaScript",
			page: {
				resources: [
					"https://js.arcgis.com/calcite-components/1.8.0/calcite.esm.js",
				],
			},
		},
		{
			name: "Mapy.com",
			page: { resources: ["https://api.mapy.cz/js/panorama/v1/panorama.js"] },
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "ArcGIS Maps SDK for JavaScript",
			page: {
				resources: ["https://www.arcgis.com/sharing/rest/content/items/1"],
			},
		},
		{
			name: "ArcGIS Maps SDK for JavaScript",
			page: {
				resources: ["https://example.com/4.31/esri/themes/light/main.css"],
			},
		},
		{ name: "Mapy.com", page: { resources: ["https://mapy.com/en/logo.svg"] } },
		{
			name: "Mapy.com",
			page: { resources: ["https://example.com/js/panorama/v1/panorama.js"] },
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

test("OpenStreetMap, from its own map images", () => {
	finds([
		{
			name: "OpenStreetMap",
			page: { resources: ["https://c.tile.openstreetmap.org/9/421/193.png"] },
		},
		{
			name: "OpenStreetMap",
			page: { resources: ["https://tile.openstreetmap.org/8/135/92.png"] },
		},
	]);
	// a file from the maker's own site, or another use of its name
	for (const { name, page: overrides } of [
		{
			name: "OpenStreetMap",
			page: { resources: ["https://www.openstreetmap.org/copyright"] },
		},
	]) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(!found.includes(name), name);
	}
});
