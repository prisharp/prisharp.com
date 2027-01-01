import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("A/B testing tools, from their snippets", () => {
	finds([
		{
			name: "Optimizely",
			page: { resources: ["https://cdn.optimizely.com/js/26942930964.js"] },
		},
		{ name: "Optimizely", page: { js: { "optimizely.initialized": true } } },
		{ name: "VWO", page: { js: { _vwo_acc_id: "1271785" } } },
		{
			name: "VWO",
			page: {
				resources: ["https://dev.visualwebsiteoptimizer.com/j.php?a=1271785"],
			},
		},
		{
			name: "GrowthBook",
			version: "2.2.0",
			page: { js: { "_growthbook.version": "2.2.0" } },
		},
		{
			name: "GrowthBook",
			page: {
				resources: [
					"https://cdn.jsdelivr.net/npm/@growthbook/growthbook/dist/bundles/auto.min.js",
				],
			},
		},
	]);
	// the images of Optimizely's content platform are not its A/B testing
	const resources = ["https://images3.cmp.optimizely.com/Zz03NDNh"];
	assert.ok(
		!names(detect(page({ resources }), technologies)).includes("Optimizely"),
	);
});

test("LaunchDarkly, from where its client reads a visitor's flags", () => {
	finds([
		{
			name: "LaunchDarkly",
			page: {
				resources: [
					"https://app.launchdarkly.com/sdk/evalx/691f98ebed094f09c14ffbeb/contexts/eyJraW5k",
				],
			},
		},
		{
			name: "LaunchDarkly",
			page: {
				resources: [
					"https://clientstream.launchdarkly.com/eval/691f98ebed094f09c14ffbeb/eyJraW5k",
				],
			},
		},
	]);
	// its docs and marketing site are not its client
	const found = names(
		detect(
			page({ resources: ["https://launchdarkly.com/docs/sdk/client-side"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("LaunchDarkly"));
});

test("Kameleoon, from its engine and the API it sets", () => {
	finds([
		{
			name: "Kameleoon",
			page: { resources: ["https://otv7gal6z6.kameleoon.io/engine.js"] },
		},
		{ name: "Kameleoon", page: { js: { "Kameleoon.API.Core": true } } },
	]);
	// a page that only links to its site, or names a global alike
	const found = names(
		detect(
			page({
				resources: ["https://www.kameleoon.com/en/blog"],
				js: { kameleoonQueue: true },
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Kameleoon"));
});

// bolt.new bundles the SDK, and its page lists too many requests for the
// browser to keep the one to LaunchDarkly
test("LaunchDarkly from its SDK's error names in a site's code", () => {
	finds([
		{
			name: "LaunchDarkly",
			page: {
				script: scripts(
					"Mt=e(`LaunchDarklyUnexpectedResponseError`),Nt=e(`LaunchDarklyInvalidEnvironmentIdError`),Lt=e(`LaunchDarklyInvalidUserError`)",
				),
			},
		},
	]);
	const found = names(
		detect(
			page({ script: scripts('const blog="LaunchDarkly feature flags"') }),
			technologies,
		),
	);
	assert.ok(!found.includes("LaunchDarkly"));
});

test("Unleash, from where its frontend SDK reads a visitor's flags", () => {
	finds([
		{
			name: "Unleash",
			page: {
				resources: [
					"https://eu.app.unleash-hosted.com/eukk0056/api/frontend/?sessionId=1",
				],
			},
		},
		{
			name: "Unleash",
			page: {
				resources: ["https://unleash.artsy.net/api/frontend?sessionId=8e8d6d"],
			},
		},
		{
			name: "Unleash",
			page: {
				resources: [
					"https://www.telia.se/.api/sitewide-unleash-edge/api/proxy?sessionId=1",
				],
			},
		},
	]);
	// a picture and a page with the word in their names, and Unleash's own site
	const found = names(
		detect(
			page({
				resources: [
					"https://media.example.com/i/Arcana-Unleashed-Banner-Desktop.jpg",
					"https://www.hellowork.com/fr-fr/unleash/hw_web_classic_serp_migration/b80e8e88",
					"https://www.getunleash.io/apple-touch-icon.png",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Unleash"));
});

// getepic.com and nfl.com load its SDK, which sets `window.flagsmith`
test("Flagsmith from the global its SDK registers", () => {
	finds([{ name: "Flagsmith", page: { js: { "flagsmith.getFlags": true } } }]);
	// a site's own setting that only names it
	const found = names(
		detect(
			page({ js: { flagsmithHost: "https://flagsmith.example.com" } }),
			technologies,
		),
	);
	assert.ok(!found.includes("Flagsmith"));
});

test("3 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Convert",
			page: {
				resources: [
					"https://cdn-4.convertexperiments.com/js/1004798-10047264.js",
				],
			},
		},
		{
			name: "Insider",
			page: {
				resources: ["https://alodokter.api.useinsider.com/ins.js?id=10005708"],
			},
		},
		{
			name: "Zoho PageSense",
			page: {
				resources: [
					"https://cdn-in.pagesense.io/js/7nbagtjv/a63a3daff87f4d33b6cffbe7a949ff5f.js",
				],
			},
		},
	]);
});

test("3 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Varioqub",
			page: { resources: ["https://abt.s3.yandex.net/expjs/latest/exp.js"] },
		},
		{
			name: "Monetate",
			page: {
				resources: [
					"https://se.monetate.net/js/2/a-24f48522/p/adidas.us/custom.js",
				],
			},
		},
	]);
});

test("Statsig from its client, but not the one inside Affirm's widget", () => {
	const statsig = (overrides) =>
		names(detect(page(overrides), technologies)).includes("Statsig");
	const key = "__STATSIG__.firstInstance._sdkKey";
	assert.ok(
		statsig({
			js: {
				__STATSIG__: true,
				[key]: "client-P1rPx0qCePYh8uvPAHpIxoJ3PTiKIbrto2nhpxbj4hC",
			},
		}),
	);
	// razer.com, before the widget has started its client
	assert.ok(
		!statsig({
			js: { __STATSIG__: true },
			resources: ["https://cdn1.affirm.com/js/v2/affirm.js"],
		}),
	);
	// eufy.com, where the widget's file is not among the page's resources
	assert.ok(
		!statsig({
			js: {
				__STATSIG__: true,
				[key]: "client-BLeunOm46BdfZXjMSze5uyovKdEpzUhn7N21W2D4jiC",
			},
		}),
	);
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "Conductrics",
			page: {
				resources: [
					"https://acs.cdn-v3.conductrics.com/ac-wwCNWYiyTq/v3/agent-api/js/f-fgEHefvxuQ/dt-sMIQILzQvxMl05SVGCS1PIqjDdlOtd",
				],
			},
		},
		{
			name: "Mida",
			page: {
				resources: [
					"https://cdn-eu.mida.so/js/optimize.js?key=1rZ95mgaRyQ5qReyvJKlzx",
				],
			},
		},
		{
			name: "Mida",
			page: {
				resources: [
					"https://cdn.mida.so/js/optimize.js?key=1rZ95mgaRyQzOReyvJKlzx",
				],
			},
		},
		{
			name: "Mutiny",
			page: {
				resources: [
					"https://client-registry.mutinycdn.com/personalize/client/641b680728e6e0f6.js",
				],
			},
		},
		{
			name: "Webtrends Optimize",
			page: {
				resources: [
					"https://c.webtrends-optimize.com/acs/accounts/6ee59d52-08f8-4ecb-932b-2b5c81eede3b/js/wt.js",
				],
			},
		},
		{
			name: "ConfigCat",
			page: { js: { "configCatClient.getValueAsync": true } },
		},
		{
			name: "Google Optimize",
			page: {
				resources: [
					"https://www.googleoptimize.com/optimize.js?id=GTM-TR9XP5W",
				],
			},
		},
		{
			name: "Optibase",
			page: { resources: ["https://app.optibase.io/script.js"] },
		},
		{
			name: "Varify",
			page: { resources: ["https://app.varify.io/varify.js"] },
		},
		{
			name: "Granify",
			page: {
				resources: ["https://cdn.granify.com/assets/javascript.js?id=TgCeU"],
			},
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "Conductrics",
			page: { resources: ["https://www.conductrics.com/js/agent-api.js"] },
		},
		{
			name: "Mida",
			page: { resources: ["https://www.mida.so/js/optimize.js"] },
		},
		{
			name: "Mutiny",
			page: { resources: ["https://www.mutinyhq.com/personalize/client.js"] },
		},
		{
			name: "Webtrends Optimize",
			page: { resources: ["https://www.webtrends-optimize.com/js/wt.js"] },
		},
		{ name: "ConfigCat", page: { js: { configCatClient: true } } },
		{
			name: "Google Optimize",
			page: { resources: ["https://example.com/js/optimize.js"] },
		},
		{
			name: "Optibase",
			page: { resources: ["https://www.optibase.io/script.js"] },
		},
		{ name: "Varify", page: { resources: ["https://varify.io/js/varify.js"] } },
		{
			name: "Granify",
			page: { resources: ["https://www.granify.com/assets/javascript.js"] },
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

test("Ninetailed, Split and Coframe, from where they ask what to show", () => {
	finds([
		{
			name: "Ninetailed",
			page: {
				resources: [
					"https://experience.ninetailed.co/v2/organizations/9f7ee18b-8e18-430a-9548-880809a6183f/environments/main/profiles",
				],
			},
		},
		{ name: "Ninetailed", page: { js: { "ninetailed.profile": true } } },
		{
			name: "Split",
			page: {
				resources: ["https://sdk.split.io/api/splitChanges?s=1.3&since=-1"],
			},
		},
		{
			name: "Split",
			page: { resources: ["https://auth.split.io/api/v2/auth?users=417640"] },
		},
		{ name: "Coframe", page: { js: { "Coframe.projectId": true } } },
		{
			name: "Coframe",
			page: {
				resources: [
					"https://ingest.app.coframe.com/ingest/v2/monitoring/69bc4c0430c5ac7c09b3159c/",
				],
			},
		},
	]);
	// a file from the maker's own site, or another use of its name
	for (const { name, page: overrides } of [
		{
			name: "Ninetailed",
			page: { resources: ["https://ninetailed.io/images/logo.svg"] },
		},
		{
			name: "Split",
			page: { resources: ["https://www.split.io/wp-content/uploads/logo.svg"] },
		},
		{
			name: "Coframe",
			page: { resources: ["https://www.coframe.com/icon.png"] },
		},
	]) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(!found.includes(name), name);
	}
});
