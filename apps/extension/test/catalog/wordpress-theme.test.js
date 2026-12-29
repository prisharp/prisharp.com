import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { wordpressThemes } from "../../src/engine/theme-names.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

const BODY = 'body[class*="wp-theme-"]|class';
const themes = technologies.filter(
	(tech) => tech.category === "WordPress theme",
);
const folderOf = (tech) => tech.signals.find((signal) => signal.theme).theme;

// a page with these files of its own, and these classes on its <body>
const site = (files, classes) =>
	page({
		url: "https://example.com/",
		resources: files.map((path) => `https://example.com${path}`),
		dom: classes ? { [BODY]: classes } : {},
	});
const found = (files, classes) =>
	names(detect(site(files, classes), technologies));

test("each theme, from its folder, its class and a child of it", () => {
	assert.equal(themes.length, 20);
	for (const tech of themes) {
		const folder = folderOf(tech);
		assert.equal(wordpressThemes[folder.toLowerCase()], tech.name);
		finds([
			{
				name: tech.name,
				page: site([`/wp-content/themes/${folder}/style.css`]),
			},
			{ name: tech.name, page: site([], `home wp-theme-${folder}`) },
			{
				name: tech.name,
				page: site(
					["/wp-content/themes/mine/style.css"],
					`wp-theme-${folder} wp-child-theme-mine`,
				),
			},
		]);
	}
});

test("a folder that only starts or ends as a theme's is not it", () => {
	for (const tech of themes) {
		const folder = folderOf(tech);
		for (const other of [`${folder}pro`, `my-${folder}`, `${folder}-2020`]) {
			assert.ok(
				!found([`/wp-content/themes/${other}/style.css`]).includes(tech.name),
				other,
			);
			assert.ok(
				!found([], `home wp-theme-${other}`).includes(tech.name),
				other,
			);
		}
		// the plugin of the same name is not the theme
		assert.ok(
			!found([`/wp-content/plugins/${folder}/style.css`]).includes(tech.name),
		);
	}
});

test("a file from another WordPress site shows neither site's theme as this one's", () => {
	const shown = names(
		detect(
			page({
				url: "https://example.com/",
				resources: [
					"https://other.example/wp-content/themes/astra/a.js",
					"https://example.com/wp-content/themes/mine/a.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!shown.includes("Astra"));
});

test("a theme implies WordPress, and Divi's tag gives its version", () => {
	assert.deepEqual(found(["/wp-content/themes/oceanwp/style.css"]), [
		"WordPress",
		"OceanWP",
	]);
	finds([
		{
			name: "Divi",
			version: "4.27.9",
			page: { meta: { generator: "Divi v.4.27.9" } },
		},
	]);
});
