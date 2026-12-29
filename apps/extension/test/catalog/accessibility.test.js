import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("translation and accessibility widgets, from the scripts they load", () => {
	finds([
		{
			name: "Weglot",
			page: { resources: ["https://cdn.weglot.com/weglot.min.js"] },
		},
		{
			name: "Localize",
			page: { resources: ["https://global.localizecdn.com/localize.js"] },
		},
		{
			name: "Localize",
			page: { resources: ["https://cdn.localizejs.com/localize.js"] },
		},
		{
			name: "GTranslate",
			page: {
				resources: ["https://cdn.gtranslate.net/widgets/latest/dropdown.js"],
			},
		},
		{
			name: "UserWay",
			page: { resources: ["https://cdn.userway.org/widget.js"] },
		},
		{
			name: "accessiBe",
			page: { resources: ["https://acsbapp.com/apps/app/dist/js/app.js"] },
		},
		{
			name: "AudioEye",
			page: { resources: ["https://wsmcdn.audioeye.com/aem.js"] },
		},
		{
			name: "AudioEye",
			page: { resources: ["https://ws.audioeye.com/ae.js"] },
		},
		{
			name: "EqualWeb",
			version: "5.0.10",
			page: {
				resources: ["https://cdn.equalweb.com/core/5.0.10/accessibility.js"],
			},
		},
		{
			name: "EqualWeb",
			version: "4.5.12",
			page: { js: { "interdeal.version": "4.5.12" } },
		},
	]);
});

test("Transifex, from Transifex Live", () => {
	finds([
		{
			name: "Transifex",
			page: { resources: ["https://cdn.transifex.com/live.js"] },
		},
	]);
	// Transifex's own site
	const found = names(
		detect(
			page({
				resources: ["https://www.transifex.com/product/transifex-live/"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Transifex"));
});

// wayground.com serves Crowdin's Website Translator from its own address
test("Crowdin, from its Website Translator", () => {
	finds([
		{
			name: "Crowdin",
			page: {
				resources: [
					"https://website-translator.app.crowdin.net/assets/proxy-translator.js",
				],
			},
		},
		{ name: "Crowdin", page: { js: { CROWDIN_CRAWLED_STRINGS: true } } },
	]);
	// a link to a project on Crowdin, and a site's own setting that names it
	const found = names(
		detect(
			page({
				resources: ["https://crowdin.com/project/namemc"],
				js: { IS_I18N_SEO_IGNORE_CROWDIN: true },
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Crowdin"));
});

// from the fourth batch of the same count of outside hosts
test("VLibras, from its script", () => {
	finds([
		{
			name: "VLibras",
			page: { resources: ["https://vlibras.gov.br/app/vlibras-plugin.js"] },
		},
	]);
});

test("VLibras is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://vlibras.gov.br/app/assets/images/vlibras-access.svg",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("VLibras"), found.join(", "));
});

test("UsableNet from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "UsableNet",
			page: { resources: ["https://a40.usablenet.com/pt/c/qualcomm/cs-start"] },
		},
	]);
});

test("Ally, from its folder", () => {
	finds([
		{
			name: "Ally",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/pojo-accessibility/assets/build/fonts.css",
				],
			},
		},
	]);
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "ReachDeck",
			page: {
				resources: ["https://www.browsealoud.com/plus/scripts/3.1.0/ba.js"],
			},
		},
		{
			name: "ReadSpeaker",
			page: {
				resources: [
					"https://cdn-eu.readspeaker.com/script/7205/webReader/webReader.js",
				],
			},
		},
		{
			name: "Allyable",
			page: {
				resources: [
					"https://portal.allyable.com/aweb?license=b5816ea6641d4f72885d7d8d3145fd39",
				],
			},
		},
		{
			name: "Hand Talk",
			page: {
				resources: [
					"https://plugin.handtalk.me/web/latest/TranslatorPanel.333332ec.js",
				],
			},
		},
		{
			name: "Rybená",
			page: {
				resources: ["https://cdn.rybena.com.br/dom/master/caixa/rybena.js"],
			},
		},
		{
			name: "UX4G",
			page: {
				resources: ["https://cdn.ux4g.gov.in/tools/accessibility-widget.js"],
			},
		},
		{
			name: "DocAccess",
			page: { resources: ["https://docaccess.com/docbox.js"] },
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "ReachDeck",
			page: {
				resources: [
					"https://example.com/www.browsealoud.com/plus/scripts/3.1.0/ba.js",
				],
			},
		},
		{
			name: "ReachDeck",
			page: { resources: ["https://www.everway.com/assets/app.js"] },
		},
		{
			name: "ReadSpeaker",
			page: {
				resources: [
					"https://example.com/cdn-eu.readspeaker.com/script/7205/webReader/webReader.js",
				],
			},
		},
		{
			name: "ReadSpeaker",
			page: { resources: ["https://www.readspeaker.com/assets/app.js"] },
		},
		{
			name: "Allyable",
			page: { resources: ["https://example.com/portal.allyable.com/aweb"] },
		},
		{
			name: "Allyable",
			page: { resources: ["https://allyable.com/assets/app.js"] },
		},
		{
			name: "Hand Talk",
			page: {
				resources: [
					"https://example.com/plugin.handtalk.me/web/latest/TranslatorPanel.333332ec.js",
				],
			},
		},
		{
			name: "Hand Talk",
			page: { resources: ["https://www.handtalk.me/assets/app.js"] },
		},
		{
			name: "Rybená",
			page: {
				resources: [
					"https://example.com/cdn.rybena.com.br/dom/master/caixa/rybena.js",
				],
			},
		},
		{
			name: "Rybená",
			page: { resources: ["https://rybena.com.br/assets/app.js"] },
		},
		{
			name: "UX4G",
			page: {
				resources: [
					"https://example.com/cdn.ux4g.gov.in/tools/accessibility-widget.js",
				],
			},
		},
		{
			name: "UX4G",
			page: { resources: ["https://www.ux4g.gov.in/assets/app.js"] },
		},
		{
			name: "DocAccess",
			page: { resources: ["https://example.com/docaccess.com/docbox.js"] },
		},
		{
			name: "DocAccess",
			page: { resources: ["https://docaccess.com/assets/app.js"] },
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
