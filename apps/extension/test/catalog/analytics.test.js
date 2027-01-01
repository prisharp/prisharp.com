import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("analytics and ad tags, from the globals their snippets set and the files they load", () => {
	const cases = [
		{
			name: "Facebook Pixel 2.9.441",
			js: { "fbq.version": "2.9.441" },
			resources: ["https://connect.facebook.net/en_US/fbevents.js"],
		},
		{
			name: "Microsoft Clarity 0.8.80-beta",
			resources: [
				"https://www.clarity.ms/tag/abcdefghij",
				"https://scripts.clarity.ms/0.8.80-beta/clarity.js",
			],
		},
		{
			name: "Yandex Metrica",
			js: { "Ya.Metrika2": true },
			resources: ["https://mc.yandex.ru/metrika/tag.js"],
		},
		{
			name: "Snowplow 4.10.3",
			js: { GlobalSnowplowNamespace: true },
			script: scripts(
				"/*!\n * Web analytics for Snowplow v4.10.3 (http://bit.ly/sp-js)\n */",
			),
		},
		{
			name: "Matomo",
			script: scripts(
				"/*!!\n * Matomo - free/libre analytics platform\n *\n * JavaScript tracking client",
			),
		},
		{ name: "Matomo", js: { "Piwik.getAsyncTrackers": true, _paq: true } },
		{
			name: "TikTok Pixel",
			js: { TiktokAnalyticsObject: "ttq" },
			resources: [
				"https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=C123&lib=ttq",
			],
		},
		{
			name: "Hotjar",
			js: { _hjSettings: true },
			resources: ["https://static.hotjar.com/c/hotjar-1000.js?sv=6"],
		},
		{
			name: "LinkedIn Insight Tag",
			js: { _linkedin_data_partner_ids: "1234567" },
			resources: ["https://snap.licdn.com/li.lms-analytics/insight.min.js"],
		},
		{
			name: "New Relic 1.324.1",
			js: { NREUM: true },
			resources: ["https://js-agent.newrelic.com/nr-spa-1.324.1.min.js"],
		},
		{
			name: "HubSpot Analytics",
			js: { _hsq: true },
			resources: ["https://js.hs-scripts.com/53.js"],
		},
	];
	for (const { name, ...overrides } of cases) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("look-alikes of analytics and ad tags are not them", () => {
	const cases = [
		// Facebook's login and share SDK, not its pixel
		{
			name: "Facebook Pixel",
			resources: ["https://connect.facebook.net/en_US/sdk.js"],
		},
		// VMware's Clarity design system shares the name
		{
			name: "Microsoft Clarity",
			resources: ["https://unpkg.com/@cds/core/global.min.css"],
		},
		// Yandex Maps, not Metrica
		{
			name: "Yandex Metrica",
			resources: ["https://api-maps.yandex.ru/2.1/?lang=en_US"],
		},
		// a site's own global named after the tracker
		{ name: "Snowplow", js: { snowplow: true } },
		// Piwik PRO's tracker fills the same queue
		{ name: "Matomo", js: { _paq: true } },
		// a TikTok video embed
		{ name: "TikTok Pixel", resources: ["https://www.tiktok.com/embed.js"] },
		// a site's own `hj` helper
		{ name: "Hotjar", js: { hj: true } },
		// a LinkedIn profile badge
		{
			name: "LinkedIn Insight Tag",
			resources: ["https://platform.linkedin.com/badges/js/profile.js"],
		},
		{ name: "New Relic", js: { newrelic: true } },
		// HubSpot's forms, which load without its tracking code
		{
			name: "HubSpot Analytics",
			resources: ["https://js.hsforms.net/forms/embed/v2.js"],
		},
	];
	for (const { name, ...overrides } of cases) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(
			!found.some((item) => item.startsWith(name)),
			`${name} not in ${found.join(", ")}`,
		);
	}
});

test("analytics tools, from their globals and the scripts they load", () => {
	finds([
		{ name: "Mixpanel", page: { js: { "mixpanel.__loaded": true } } },
		{
			name: "Mixpanel",
			version: "2.83.0",
			page: {
				resources: ["https://cdn.mxpnl.com/libs/mixpanel-2.83.0.min.js"],
			},
		},
		{
			name: "Amplitude",
			page: {
				resources: ["https://cdn.amplitude.com/script/e3e918f2.experiment.js"],
			},
		},
		{
			name: "Amplitude",
			page: { resources: ["https://api2.amplitude.com/2/httpapi"] },
		},
		{ name: "Heap", page: { js: { "heap.appid": "1489735350" } } },
		{
			name: "Heap",
			page: {
				resources: [
					"https://cdn.us.heap-api.com/v5/heapjs-static/5.3.19/core/heap.js",
				],
			},
		},
		{ name: "FullStory", page: { js: { _fs_namespace: "FS" } } },
		{
			name: "FullStory",
			page: { resources: ["https://edge.fullstory.com/s/fs.js"] },
		},
		{ name: "Pendo", page: { js: { "pendo.VERSION": "2.351.1_prod-io" } } },
		{
			name: "Pendo",
			page: {
				resources: ["https://cdn.pendo.io/agent/static/50ff22c7/pendo.js"],
			},
		},
		{
			name: "Mouseflow",
			version: "19.23",
			page: { js: { "mouseflow.version": "19.23" } },
		},
		{
			name: "Mouseflow",
			page: { resources: ["https://cdn.mouseflow.com/projects/77126e56.js"] },
		},
		{
			name: "Crazy Egg",
			page: {
				resources: ["https://script.crazyegg.com/pages/scripts/0132/3760.js"],
			},
		},
		{
			name: "Lucky Orange",
			page: {
				resources: [
					"https://tools.luckyorange.com/core/lo.js?site-id=a4e370c0",
				],
			},
		},
		{ name: "LogRocket", page: { js: { _lr_loaded: true } } },
		{
			name: "LogRocket",
			page: { resources: ["https://cdn.lr-ingest.com/LogRocket.min.js"] },
		},
		{ name: "Simple Analytics", page: { js: { sa_loaded: true } } },
		{
			name: "Simple Analytics",
			page: { resources: ["https://scripts.simpleanalyticscdn.com/latest.js"] },
		},
		{ name: "GoatCounter", page: { js: { "goatcounter.count": true } } },
		{
			name: "GoatCounter",
			page: { resources: ["https://gc.zgo.at/count.js"] },
		},
		{ name: "Chartbeat", page: { js: { _sf_async_config: true } } },
		{
			name: "Chartbeat",
			page: { resources: ["https://static.chartbeat.com/js/chartbeat_mab.js"] },
		},
		{ name: "Statcounter", page: { js: { _statcounter: true } } },
		{
			name: "Statcounter",
			page: { resources: ["https://www.statcounter.com/counter/counter.js"] },
		},
		{ name: "Clicky", page: { js: { clicky_site_ids: true } } },
		{
			name: "Clicky",
			page: { resources: ["https://static.getclicky.com/js"] },
		},
		{ name: "Contentsquare", page: { js: { CS_CONF: true } } },
		{
			name: "Contentsquare",
			page: { resources: ["https://t.contentsquare.net/uxa/355d5ac78f8a5.js"] },
		},
		{ name: "RudderStack", page: { js: { RudderStackGlobals: true } } },
		{
			name: "RudderStack",
			page: { resources: ["https://cdn.rudderlabs.com/v3/modern/rsa.min.js"] },
		},
		{
			name: "Parse.ly",
			version: "2.3.0",
			page: { js: { "PARSELY.version": "2.3.0" } },
		},
		{
			name: "Parse.ly",
			page: { resources: ["https://cdn.parsely.com/keys/theverge.com/p.js"] },
		},
	]);
});

test("visitor analytics and B2B tags, from the scripts they load", () => {
	finds([
		{
			name: "Segment",
			page: {
				resources: [
					"https://cdn.segment.com/analytics.js/v1/NBBzVMlQO9GFFqU6upGyk4gqf6zV28TH/analytics.min.js",
				],
			},
		},
		{
			name: "Segment",
			page: {
				resources: [
					"https://cdn.segment.com/v1/projects/qbUubtShzPR7jpBCsJDHFRx2LsvwOtx1/settings",
				],
			},
		},
		{
			name: "Quantcast",
			page: { resources: ["https://secure.quantserve.com/quant.js"] },
		},
		{
			name: "Pardot",
			page: { resources: ["https://pi.pardot.com/pd.js"] },
		},
		{ name: "Pardot", page: { js: { piAId: "421422" } } },
		{
			name: "6sense",
			page: {
				resources: [
					"https://j.6sc.co/j/e1a76594-779b-4529-b852-0284e5fe92ab.js",
				],
			},
		},
		{
			name: "Demandbase",
			page: { resources: ["https://tag.demandbase.com/yctzT6hf.min.js"] },
		},
		{
			name: "ZoomInfo",
			page: { resources: ["https://js.zi-scripts.com/zi-tag.js"] },
		},
		{
			name: "Clearbit",
			page: {
				resources: [
					"https://tag.clearbitscripts.com/v1/pk_44f2f0feca41d0f210ba762b7ed91ae7/tags.js",
				],
			},
		},
		{
			name: "Leadfeeder",
			page: {
				resources: ["https://sc.lfeeder.com/lftracker_v1_Xbp1oaEoY9g7EdVj.js"],
			},
		},
		{
			name: "RB2B",
			page: {
				resources: [
					"https://s3-us-west-2.amazonaws.com/b2bjsstore/b/5Z6PVLHY0D6R/reb2b.js.gz",
				],
			},
		},
		{
			name: "Warmly",
			page: {
				resources: [
					"https://opps-widget.getwarmly.com/warmly.js?clientId=15c361f2326fab22f882ca9be9bd9e32",
				],
			},
		},
		{
			name: "Adobe Target",
			version: "2.11.7",
			page: { js: { "adobe.target.VERSION": "2.11.7" } },
		},
		{
			name: "Adobe Target",
			page: {
				resources: [
					"https://twilio.tt.omtrdc.net/rest/v1/delivery?client=twilio&version=2.11.7",
				],
			},
		},
		{
			name: "Akamai mPulse",
			page: {
				resources: [
					"https://s.go-mpulse.net/boomerang/QZZX4-MBWDA-VA3FP-ZCW7N-BZ29K",
				],
			},
		},
		{
			name: "Tealium",
			page: {
				resources: ["https://tags.tiqcdn.com/utag/gusto/main/prod/utag.js"],
			},
		},
		{ name: "Tealium", page: { js: { "utag.cfg.v": "ut4.51.202611231609" } } },
		{
			name: "X Pixel",
			page: { resources: ["https://static.ads-twitter.com/uwt.js"] },
		},
		{
			name: "Outbrain",
			page: { resources: ["https://widgets.outbrain.com/outbrain.js"] },
		},
		{
			name: "G2",
			page: {
				resources: [
					"https://tracking-api.g2.com/attribution_tracking/conversions/1283.js?p=https://www.airtable.com/&e=",
				],
			},
		},
		{
			name: "Capterra",
			page: { resources: ["https://tr.capterra.com/static/wp.js"] },
		},
	]);
});

test("experience analytics, personalization and tag managers, from their scripts", () => {
	finds([
		{ name: "Adobe Analytics", page: { js: { s_c_il: true } } },
		{
			name: "Adobe Analytics",
			version: "2.23.0",
			page: {
				resources: [
					"https://smetrics.lpl.com/b/ss/lpl-global/1/JS-2.23.0-LGU4/s65610517812447?AQB=1&ndh=1",
				],
			},
		},
		{
			name: "Quantum Metric",
			page: {
				resources: ["https://cdn.quantummetric.com/qscripts/quantum-usbank.js"],
			},
		},
		{ name: "Quantum Metric", page: { js: { QuantumMetricAPI: true } } },
		{
			name: "Decibel",
			page: {
				resources: ["https://cdn.decibelinsight.net/i/13798/517613/di.js"],
			},
		},
		{
			name: "Dynamic Yield",
			page: {
				resources: ["https://cdn.dynamicyield.com/api/8777046/api_dynamic.js"],
			},
		},
		{
			name: "Salesforce Personalization",
			page: {
				resources: [
					"https://cdn.evgnet.com/beacon/b55685555553mvdzw3n3n3o2745303/idexx_prod/scripts/evergage.min.js",
				],
			},
		},
		{
			name: "Ensighten",
			page: {
				resources: ["https://nexus.ensighten.com/uw-jal/g_stage/Bootstrap.js"],
			},
		},
		{
			name: "Ensighten",
			page: { js: { "Bootstrapper.ensightenOptions": true } },
		},
	]);
});

test("Google Analytics, from GA4 hits to its newer addresses and through a site's own domain", () => {
	for (const url of [
		"https://www.google-analytics.com/g/s/collect?v=2&_gsid=abc",
		"https://analytics.google.com/g/collect?v=2&tid=G-ABC123",
		"https://collect.example.com/g/collect?v=2&tid=G-QTVTHYLBQS&gtm=45g9",
	]) {
		const found = names(detect(page({ resources: [url] }), technologies));
		assert.ok(found.includes("Google Analytics"), url);
	}
});

test("Vercel Analytics bundled into a site's code, from its queue and its mode", () => {
	const found = names(
		detect(page({ js: { va: true, vam: "production" } }), technologies),
	);
	assert.ok(found.includes("Vercel Analytics"), found.join(", "));
	const one = names(detect(page({ js: { va: true } }), technologies));
	assert.ok(!one.includes("Vercel Analytics"), "a global named va alone");
});

test("PostHog, Plausible and Ahrefs, from what each leaves when served from the site", () => {
	finds([
		{ name: "PostHog", page: { js: { _POSTHOG_REMOTE_CONFIG: true } } },
		{ name: "PostHog", page: { js: { __PosthogExtensions__: true } } },
		{
			name: "Plausible",
			page: { dom: { "[class*='plausible-event-name=']|": true } },
		},
		{
			name: "Ahrefs Web Analytics",
			page: { resources: ["https://analytics.ahrefs.com/analytics.js"] },
		},
	]);
	const found = names(
		detect(
			page({
				js: { posthogDocs: true },
				resources: ["https://ahrefs.com/blog/plausible-analytics/"],
			}),
			technologies,
		),
	);
	for (const name of ["PostHog", "Plausible", "Ahrefs Web Analytics"])
		assert.ok(!found.includes(name), name);
});

test("Pirsch, from its tracking script", () => {
	finds([
		{
			name: "Pirsch",
			page: { resources: ["https://api.pirsch.io/pirsch-extended.js"] },
		},
		{
			name: "Pirsch",
			page: { resources: ["https://api.pirsch.io/pirsch.js"] },
		},
	]);
	// Pirsch's own site
	const found = names(
		detect(
			page({
				resources: ["https://pirsch.io/static/img/favicon/favicon-32x32.png"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Pirsch"));
});

// found by counting the outside hosts the 10,000 crawled sites load files from
test("Marfeel, Siteimprove Analytics, LiveInternet, Echobox, Digital Analytics Program, Bizible, Baidu Tongji, Adobe Experience Platform Web SDK, Piano Analytics, Gemius, from their scripts and calls", () => {
	finds([
		{
			name: "Marfeel",
			page: {
				resources: ["https://sdk.mrf.io/statics/marfeel-sdk.es5.js?id=4604"],
			},
		},
		{
			name: "Siteimprove Analytics",
			page: {
				resources: [
					"https://siteimproveanalytics.com/js/siteanalyze_6114620.js",
				],
			},
		},
		{
			name: "LiveInternet",
			page: {
				resources: ["https://counter.yadro.ru/hit?t44.6;r;s1280*800*24"],
			},
		},
		{
			name: "Echobox",
			page: { resources: ["https://applets.ebxcdn.com/ebx.js"] },
		},
		{
			name: "Digital Analytics Program",
			page: {
				resources: [
					"https://dap.digitalgov.gov/Universal-Federated-Analytics-Min.js?agency=GSA",
				],
			},
		},
		{
			name: "Bizible",
			page: { resources: ["https://cdn.bizible.com/scripts/bizible.js"] },
		},
		{
			name: "Bizible",
			page: {
				resources: [
					"https://cdn.bizibly.com/u?_biz_u=5e2811179eb048b58a59cdaf299e09a3",
				],
			},
		},
		{
			name: "Baidu Tongji",
			page: {
				resources: [
					"https://hm.baidu.com/hm.js?c37800fabdf21cf4f786cb0d5f794f12",
				],
			},
		},
		{
			name: "Adobe Experience Platform Web SDK",
			page: {
				resources: [
					"https://edge.adobedc.net/ee/va6/v1/interact?configId=9d778c5d",
				],
			},
		},
		{
			name: "Adobe Experience Platform Web SDK",
			page: {
				resources: [
					"https://paloaltonetworks.data.adobedc.net/ee/va6/v1/interact?configId=f80836f8",
				],
			},
		},
		{
			name: "Piano Analytics",
			page: { resources: ["https://tag.aticdn.net/piano-analytics.js"] },
		},
		{
			name: "Piano Analytics",
			page: { resources: ["https://tag.aticdn.net/604513/smarttag.js"] },
		},
		{
			name: "Gemius",
			page: { resources: ["https://gahu.hit.gemius.pl/xgemius.js"] },
		},
		{
			name: "Gemius",
			page: { resources: ["https://spir.hit.gemius.pl/gemiuslib.js"] },
		},
	]);
});

test("Marfeel is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.marfeel.com/docs/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Marfeel"), found.join(", "));
});

test("Siteimprove Analytics is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.siteimprove.com/platform/analytics/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Siteimprove Analytics"), found.join(", "));
});

test("LiveInternet is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.liveinternet.ru/rating/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("LiveInternet"), found.join(", "));
});

test("Echobox is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.echobox.com/social"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Echobox"), found.join(", "));
});

test("Digital Analytics Program is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://digital.gov/guides/dap/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Digital Analytics Program"), found.join(", "));
});

test("Bizible is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: ["https://business.adobe.com/products/marketo/bizible.html"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Bizible"), found.join(", "));
});

test("Baidu Tongji is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://www.baidu.com/img/flexible/logo/pc/result.png",
					"https://hmcdn.baidu.com/static/tongji/plugins/UrlChangeTracker.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Baidu Tongji"), found.join(", "));
});

test("Adobe Experience Platform Web SDK is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://experienceleague.adobe.com/en/docs/experience-platform/web-sdk/home",
				],
			}),
			technologies,
		),
	);
	assert.ok(
		!found.includes("Adobe Experience Platform Web SDK"),
		found.join(", "),
	);
});

test("Piano Analytics is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://piano.io/product/analytics/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Piano Analytics"), found.join(", "));
});

test("Gemius is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://ls.hit.gemius.pl/lsget.html#dbg=1",
					"https://www.gemius.com/",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Gemius"), found.join(", "));
});

// a second batch from the same count of outside hosts
test("Clay, Salesloft, Vector, Slate, Branch, Common Room, Apollo.io, Dreamdata, from their scripts and calls", () => {
	finds([
		{
			name: "Clay",
			page: {
				resources: ["https://cdn.claydar.com/releases/latest/radar.min.js"],
			},
		},
		{
			name: "Salesloft",
			page: { resources: ["https://scout-cdn.salesloft.com/sl.js"] },
		},
		{ name: "Vector", page: { resources: ["https://cdn.vector.co/pixel.js"] } },
		{
			name: "Slate",
			page: { resources: ["https://mx.technolutions.net/ping?id=a1b2c3"] },
		},
		{
			name: "Branch",
			page: { resources: ["https://cdn.branch.io/branch-latest.min.js"] },
		},
		{
			name: "Common Room",
			page: {
				resources: [
					"https://cdn.cr-relay.com/v1/site/b4b021de-a595-4d20-a2ad-5f1ba1678b06/signals.js",
				],
			},
		},
		{
			name: "Apollo.io",
			page: {
				resources: [
					"https://assets.apollo.io/micro/website-tracker/tracker.iife.js",
				],
			},
		},
		{
			name: "Dreamdata",
			page: {
				resources: [
					"https://cdn.dreamdata.cloud/scripts/analytics/next/dreamdata.min.js",
				],
			},
		},
	]);
});

test("Clay is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://www.clay.com/blog"] }), technologies),
	);
	assert.ok(!found.includes("Clay"), found.join(", "));
});

test("Salesloft is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: ["https://www.salesloft.com/scripts/vidyard-tracking.js"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Salesloft"), found.join(", "));
});

test("Vector is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.vector.co/favicon.svg"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Vector"), found.join(", "));
});

test("Slate is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://technolutions.com/"] }), technologies),
	);
	assert.ok(!found.includes("Slate"), found.join(", "));
});

test("Branch is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://cdn.branch.io/static/styles.css"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Branch"), found.join(", "));
});

test("Common Room is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.commonroom.io/blog"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Common Room"), found.join(", "));
});

test("Apollo.io is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: ["https://www.apollo.io/_next/static/chunks/main.js"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Apollo.io"), found.join(", "));
});

test("Dreamdata is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://cdn.dreamdata.cloud/images/icon_192.png"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Dreamdata"), found.join(", "));
});

// a third batch from the same count of outside hosts
test("Oracle Eloqua, GfK, whos.amung.us, Top.Mail.Ru, Invoca, BrightEdge, Silktide, from their scripts and calls", () => {
	finds([
		{
			name: "Oracle Eloqua",
			page: { resources: ["https://img.en25.com/i/elqCfg.min.js"] },
		},
		{
			name: "Oracle Eloqua",
			page: { resources: ["https://s1234.t.eloqua.com/visitor/v200/svrGP"] },
		},
		{
			name: "GfK",
			page: { resources: ["https://es-config.sensic.net/s2s-web.js"] },
		},
		{
			name: "whos.amung.us",
			page: { resources: ["https://whos.amung.us/pingjs/?k=a3479d745c8c"] },
		},
		{
			name: "Top.Mail.Ru",
			page: { resources: ["https://top-fwz1.mail.ru/js/code.js"] },
		},
		{
			name: "Invoca",
			page: {
				resources: ["https://solutions.invocacdn.com/js/invoca-latest.min.js"],
			},
		},
		{
			name: "BrightEdge",
			page: {
				resources: [
					"https://cdn.bc0a.com/autopilot/f00000000319114/autopilot_sdk.js",
				],
			},
		},
		{
			name: "Silktide",
			page: {
				resources: [
					"https://analytics.silktide.com/8b1692856f73ab0806d885f48b376919.js",
				],
			},
		},
	]);
});

test("Oracle Eloqua is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://img06.en25.com/Web/OracleDyn/hero-bg.jpg"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Oracle Eloqua"), found.join(", "));
});

test("GfK is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://es-config.sensic.net/3pc.html"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("GfK"), found.join(", "));
});

test("whos.amung.us is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://whos.amung.us/stats/"] }), technologies),
	);
	assert.ok(!found.includes("whos.amung.us"), found.join(", "));
});

test("Top.Mail.Ru is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://privacy-cs.mail.ru/static/sync-loader.js"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Top.Mail.Ru"), found.join(", "));
});

test("Invoca is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://pnapi.invoca.net/3051/na.json"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Invoca"), found.join(", "));
});

test("BrightEdge is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://ixfd2-api.bc0a.com/api/ixf/1.0.0/get_capsule/f00000000319114/0668886200",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("BrightEdge"), found.join(", "));
});

test("Silktide is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://silktide.com/"] }), technologies),
	);
	assert.ok(!found.includes("Silktide"), found.join(", "));
});

// a fourth batch from the same count of outside hosts
test("AppsFlyer, Mediascope, DotMetrics, PathFactory, Smartocto, Knotch, from their scripts and calls", () => {
	finds([
		{
			name: "AppsFlyer",
			page: { resources: ["https://websdk.appsflyer.com/?st=banners&"] },
		},
		{
			name: "AppsFlyer",
			page: {
				resources: ["https://websdk.appsflyersdk.com/manifestLoader.v1.js"],
			},
		},
		{
			name: "Mediascope",
			page: { resources: ["https://www.tns-counter.ru/tcounter.js"] },
		},
		{
			name: "DotMetrics",
			page: {
				resources: ["https://uk-script.dotmetrics.net/door.js?id=11726"],
			},
		},
		{
			name: "PathFactory",
			page: {
				resources: [
					"https://cdn-app.pathfactory.com/production/jukebox-lite/current/jukebox.js",
				],
			},
		},
		{
			name: "Smartocto",
			page: { resources: ["https://tentacles.smartocto.com/ten/tentacle.js"] },
		},
		{
			name: "Knotch",
			page: {
				resources: ["https://www.knotch-cdn.com/ktag/latest/ktag.min.js"],
			},
		},
	]);
});

test("AppsFlyer is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://wa.onelink.me/v1/onelink"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("AppsFlyer"), found.join(", "));
});

test("Mediascope is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://mediascope.net/"] }), technologies),
	);
	assert.ok(!found.includes("Mediascope"), found.join(", "));
});

test("DotMetrics is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.dotmetrics.net/images/favicon.ico"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("DotMetrics"), found.join(", "));
});

test("PathFactory is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://www.pathfactory.com/"] }), technologies),
	);
	assert.ok(!found.includes("PathFactory"), found.join(", "));
});

test("Smartocto is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://smartocto.com/"] }), technologies),
	);
	assert.ok(!found.includes("Smartocto"), found.join(", "));
});

test("Knotch is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://www.knotch.com/"] }), technologies),
	);
	assert.ok(!found.includes("Knotch"), found.join(", "));
});

test("Adjust, from its tracker links and its SDK", () => {
	finds([
		{
			name: "Adjust",
			page: {
				dom: {
					"a[href*='app.adjust.com/'], a[href*='.adj.st/']|": true,
				},
			},
		},
		{ name: "Adjust", page: { js: { "Adjust.initSdk": true } } },
	]);
});

test("Adjust is not found from a link to its own site", () => {
	const found = names(
		detect(
			page({
				resources: ["https://www.adjust.com/wp-content/themes/adjust/app.js"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Adjust"), found.join(", "));
});

test("2 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Algolia Insights",
			page: { js: { AlgoliaAnalyticsObject: "aa" } },
		},
		{
			name: "CNZZ",
			page: { resources: ["https://s9.cnzz.com/z_stat.php?id=1"] },
		},
	]);
});

test("4 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Maze",
			page: {
				resources: [
					"https://snippet.maze.co/maze-universal-loader.js?apiKey=dcf42bf8-7cad-4554-9941-31490080dafb",
				],
			},
		},
		{ name: "Mapp Intelligence", page: { js: { webtrekkConfig: true } } },
		{ name: "Jentis", page: { js: { "jentisApp.initialized": true } } },
		{
			name: "ProfitWell",
			page: {
				resources: [
					"https://public.profitwell.com/js/profitwell.js?auth=53f534183f43f5110cb688bef343b0bd",
				],
			},
		},
	]);
});

test("21 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Piwik PRO",
			page: { resources: ["https://adac.containers.piwik.pro/ppms.js"] },
		},
		{
			name: "etracker",
			page: { resources: ["https://code.etracker.com/code/e.js"] },
		},
		{
			name: "Dub",
			page: { resources: ["https://www.dubcdn.com/analytics/script.js"] },
		},
		{
			name: "Rambler Top-100",
			page: { resources: ["https://st.top100.ru/top100/top100.js"] },
		},
		{
			name: "Kilkaya",
			page: {
				resources: ["https://cl.k5a.io/614855c8e16cdd72901684f2.module.js"],
			},
		},
		{
			name: "Medietall",
			page: { resources: ["https://log.medietall.no/analytics.v2.js"] },
		},
		{
			name: "Macromill",
			page: {
				resources: [
					"https://img.macromill.com/js/us001910ptw/3000031655-14/lognos.js",
				],
			},
		},
		{
			name: "User Insight",
			page: { resources: ["https://cs.nakanohito.jp/b3/bi.js"] },
		},
		{
			name: "Oktopost",
			page: { resources: ["https://static.oktopost.com/oktrk.js"] },
		},
		{
			name: "CaliberMind",
			page: { resources: ["https://cdn.calibermind.com/a.js"] },
		},
		{ name: "Pocus", page: { resources: ["https://pocustrack.com/pocus.js"] } },
		{
			name: "Factors.ai",
			page: { resources: ["https://app.factors.ai/assets/factors.js"] },
		},
		{
			name: "Bloomreach",
			page: { resources: ["https://api-mktg.bash.com/js/exponea.min.js"] },
		},
		{
			name: "HockeyStack",
			page: {
				resources: [
					"https://cdn.jsdelivr.net/npm/hockeystack@latest/hockeystack.min.js",
				],
			},
		},
		{
			name: "Wysistat",
			page: { resources: ["https://www.wysistat.com/ws.jsa"] },
		},
		{
			name: "CleverTap",
			page: {
				resources: [
					"https://in1.clevertap-prod.com/a?t=96&type=push&d=N4IgLgngDgpiBcIYDcYDswgDROWAcgIYC2ciACoQOYwD6yAlgM4NgwAm2uYAIoWIQShmAGwD2VGuwZoEINGK5QR%2FAGZiATsTmEARgFoA7jF0s2%2BtDENKVYdVtpoSZeTAAeYGmmO6uugK4slkxMcgGhOKgaLGKyiAAsAHQAHIkArCAAvjgMnIgASgCcafrJANIA6vplAOxpAFpKVAgAjDiEqkIgIgy%2BiD76TOwA1vrIAEyJNelKGmJgYgDGYiJyABZgYFCh2SAV9flltADCAIIAsuRdhgzEUAgADDg3YCKLCADaALrPTO%2FwTxAhlU%2F2Au0MSyE4LQ7D%2Bj2eMJBUIR7Eh8DBmUyQAA&rn=4&i=1797183358&sn=0&s=1797183359&gc=bfdf2fbdb50c43c88c31288202112e12&tries=1&origin=https%3A%2F%2Fwww.abhibus.com&useIP=false&r=1797183359217",
				],
			},
		},
		{
			name: "IO Technologies",
			page: {
				resources: [
					"https://tt.onthe.io/uniques/?current=13&holding=129535a7379c18408ac7572aec0014fb&hash_user=8e5380925.42390b766_1797167939624&1797167939681",
				],
			},
		},
		{
			name: "Unify",
			page: {
				resources: [
					"https://tag.unifyintent.com/v1/4yr2j4VPA6Q7ZRNnSQHEcj/script.js",
				],
			},
		},
		{
			name: "Intentsify",
			page: {
				resources: [
					"https://tracking.intentsify.io/page-tracking/intentsify-gainsight/https%3A%2F%2Fwww.gainsight.com%2Fproduct-experience%2F",
				],
			},
		},
		{
			name: "UserReport",
			page: { resources: ["https://cdn.userreport.com/userreport.js"] },
		},
		{
			name: "BlueConic",
			page: { resources: ["https://cdn.blueconic.net/bostonglobemedia.js"] },
		},
	]);
});

test("new signals for analytics already in the catalog, from the crawl of the top 10,000 sites", () => {
	finds([
		{
			name: "Yandex Metrica",
			page: { resources: ["https://mc.yandex.com/metrika-tags/_/tag_ec.js"] },
		},
		{
			name: "Segment",
			page: {
				resources: [
					"https://cdn.segment.com/analytics-next/bundles/ajs-destination.bundle.4f2a1d.js",
				],
			},
		},
		{
			name: "Gemius",
			page: { resources: ["https://gars.hit.gemius.pl/fpdata.js"] },
		},
		{
			name: "Piano Analytics",
			page: { resources: ["https://logs1186.xiti.com/hit.xiti?s=516084"] },
		},
	]);
});

test("True Anthem from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "True Anthem",
			page: { resources: ["https://tru.am/scripts/ta-pagesocial-sdk.js"] },
		},
	]);
});

test("Baidu Tongji, from its script under its earlier name", () => {
	finds([
		{
			name: "Baidu Tongji",
			page: {
				resources: [
					"https://hm.baidu.com/h.js?1fc983b4c305d209e7e05d96e713939f",
				],
			},
		},
	]);
});

test("Baidu Tongji is not found from the queue Convert's script sets", () => {
	const found = names(
		detect(
			page({
				js: { _hmt: true },
				resources: [
					"https://cdn-4.convertexperiments.com/v1/js/10016478-10017097.js?environment=production",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Baidu Tongji"), found.join(", "));
});

test("WP Statistics and Burst Statistics, from their folders", () => {
	finds([
		{
			name: "WP Statistics",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-statistics/assets/js/tracker.js",
				],
			},
		},
		{
			name: "Burst Statistics",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/burst-statistics/endpoint.php",
				],
			},
		},
	]);
});

test("6 marketing tools from the crawl, from the scripts, globals and elements they leave", () => {
	const from = (...resources) => ({ resources });
	finds([
		{
			name: "Salesforce Marketing Cloud",
			page: from("https://10973357.collect.igodigital.com/collect.js"),
		},
		{
			name: "Salesforce Marketing Cloud",
			page: { js: { "_etmc.setOrgId": true } },
		},
		{
			name: "RD Station",
			page: from(
				"https://d335luupugsy2.cloudfront.net/js/loader-scripts/d053e337-dc40-412f-94f2-3aec5239708c-loader.js",
			),
		},
		{
			name: "RD Station",
			page: from(
				"https://d335luupugsy2.cloudfront.net/js/rdstation-forms/stable/rdstation-forms.min.js",
			),
		},
		{
			name: "RD Station",
			page: { js: { RDStationTrackingCodeChecker: true } },
		},
		{ name: "Mautic", page: { js: { MauticTrackingObject: "mt" } } },
		{
			name: "Dynamics 365 Marketing",
			page: from(
				"https://mktdplp102cdn.azureedge.net/public/latest/js/ws-tracking.js?v=1.78.2008.0",
			),
		},
		{
			name: "Dynamics 365 Marketing",
			page: from(
				"https://mktdplp102cdn.azureedge.net/public/latest/js/form-loader.js?v=1.69.1065.0",
			),
		},
		{
			name: "Dynamics 365 Marketing",
			page: { dom: { ".d365-mkt-config|": true } },
		},
		{
			name: "Albacross",
			page: from("https://serve.albacross.com/track.js"),
		},
		{ name: "Albacross", page: { js: { _nQc: "89930110" } } },
		{
			name: "Lead Forensics",
			page: from("https://secure.leadforensics.com/js/55042.js"),
		},
		{
			name: "Lead Forensics",
			page: from(
				"https://consortiumtradeagency.com/Track/Capture.aspx?retType=js&trk_jshv=1&trk_uid=&trk_user=812646&trk_sw=1280",
			),
		},
		{
			name: "Lead Forensics",
			page: {
				script: scripts('var t=null,u="lfuuid=",r,i,n;try{for(r=document.co'),
			},
		},
		// the copy it serves with Webeo, its sister product
		{
			name: "Lead Forensics",
			page: { script: scripts("var i=window.__webeoLfClientId||173995") },
		},
		// the script and the image of the same code, which only count together
		{
			name: "Lead Forensics",
			page: {
				resources: ["https://secure.intelligentdatawisdom.com/js/788945.js"],
				html: '<noscript><img alt="" src="https://secure.intelligentdatawisdom.com/788945.png" style="display:none;"/></noscript>',
			},
		},
		{
			name: "Lead Forensics",
			page: {
				resources: ["https://secure.norm0care.com/js/173995.js"],
				html: '<noscript><img alt="" src=https://secure.norm0care.com/173995.png style="display:none;" /></noscript>',
			},
		},
	]);
});

test("look-alikes of the 6 marketing tools claim none of them", () => {
	const none = [
		"Salesforce Marketing Cloud",
		"RD Station",
		"Mautic",
		"Dynamics 365 Marketing",
		"Albacross",
		"Lead Forensics",
	];
	const claims = (overrides) =>
		names(detect(page(overrides), technologies)).filter((name) =>
			none.some((one) => name.startsWith(one)),
		);
	assert.deepEqual(
		claims({
			resources: [
				// another company's analytics, and an Adobe Launch file about it
				"https://agent.marketingcloudfx.com/mcfx.js",
				"https://www.pwc.com/content/pwc/script/us/en/adobe-launch/salesforce/sfmc-integration.js",
				"https://d111111abcdef8.cloudfront.net/js/loader-scripts/a-loader.js",
				"https://example.com/mtc.js",
				"https://cdn.appdynamics.com/adrum/adrum-24.4.0.4454.js",
				"https://albacross.com/logo.svg",
				// a numbered script alone, as other tools have
				"https://secure.example.com/js/265845.js",
				"https://cdn.optimizely.com/js/5042415468281856.js",
				"https://www.leadforensics.com/wp-content/uploads/logo.png",
				"https://example.com/Track/Capture.aspx?id=4",
			],
			// the queue a site sets before the script loads, and Alibaba's images
			js: { _etmc: true, _et_img_542006: true, _nQc: "en" },
			script: scripts(
				'v.getMarketingCloudVisitorID();var a={"d335luupugsy2.cloudfront.net":1,"mautic.com":1,"albacross.com":1,"secure.leadforensics.com":["Analytics"]}',
			),
			html: "<p>We connect Mautic, RD Station, Albacross and Lead Forensics.</p>",
		}),
		[],
	);
	// a numbered image alone
	assert.deepEqual(
		claims({ html: '<img src="https://www.example.com/788945.png">' }),
		[],
	);
});

test("Profound, from its pixel or its queue, and not from a link to its site", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	for (const overrides of [
		{ resources: ["https://pixel.profound.click/sdk/v1/p.core.js"] },
		{ resources: ["https://events.profound.click/api/v1/events"] },
		{ js: { "pfq.__core": true } },
	]) {
		assert.deepEqual(found(overrides), ["Profound"]);
	}
	assert.deepEqual(
		found({
			resources: ["https://static.tryprofound.com/favicons/v1/auto.svg"],
			html: '<a href="https://www.tryprofound.com">Profound</a>',
		}),
		[],
	);
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "Histats",
			page: { resources: ["https://s10.histats.com/js15_as.js"] },
		},
		{
			name: "ShinyStat",
			page: {
				resources: [
					"https://codicebusiness.shinystat.com/cgi-bin/getcod.cgi?USER=ilrestodelcarlino&NODW=yes",
				],
			},
		},
		{
			name: "Snitcher",
			page: {
				resources: ["https://cdn.snitcher.com/releases/latest/radar.min.js"],
			},
		},
		{
			name: "Snitcher",
			page: { resources: ["https://snid.snitcher.com/8418653.js"] },
		},
		{
			name: "Koala",
			page: { resources: ["https://cdn.getkoala.com/v1/admixer/sdk.js"] },
		},
		{ name: "Leadsy", page: { resources: ["https://r2.leadsy.ai/tag.js"] } },
		{
			name: "UserGems",
			page: {
				resources: [
					"https://api.usergems.com/static/api/js/wv-ug-fPhOTDiCGZIM3Hyb.js",
				],
			},
		},
		{
			name: "Userled",
			page: {
				resources: [
					"https://sdk.userledclient.io/?appId=743a0b26-d613-443e-9c23-ecde9f031869&snippetVersion=4.0.0",
				],
			},
		},
		{
			name: "Reo.Dev",
			page: { resources: ["https://static.reo.dev/123409b1f7b05ac/reo.js"] },
		},
		{
			name: "MadKudu",
			page: {
				resources: [
					"https://cdn.madkudu.com/madkudu.js/v1/71747504f0f323b9e5e498083f4b6b5b/madkudu.min.js",
				],
			},
		},
		{
			name: "Inspectlet",
			page: {
				resources: [
					"https://cdn.inspectlet.com/inspectlet.js?wid=1904372509&r=499361",
				],
			},
		},
		{
			name: "Beusable",
			page: {
				resources: ["https://rum.beusable.net/load/b260304e103503u230?url=x"],
			},
		},
		{
			name: "Beusable",
			page: {
				resources: ["https://samsungscript.beusable.net/rum.v1.0.0.min.js"],
			},
		},
		{
			name: "Ptengine",
			page: { resources: ["https://js.ptengine.jp/313e0e53.js"] },
		},
		{
			name: "Ptengine",
			page: { resources: ["https://js.ptengine.com/1fotbhvl.js"] },
		},
		{
			name: "Mieruca Heatmap",
			page: {
				resources: [
					"https://hm.mieru-ca.com/service/js/mieruca-hm.js?v=1797699544818",
				],
			},
		},
		{ name: "Mieruca Heatmap", page: { js: { __mieruca_heatmap: true } } },
		{
			name: "Metricool",
			page: { resources: ["https://tracker.metricool.com/resources/be.js"] },
		},
		{
			name: "Roistat",
			page: { resources: ["https://cllctr.roistat.com/counter.js"] },
		},
		{
			name: "Roistat",
			page: {
				resources: [
					"https://cloud.roistat.com/api/site/1.0/4c1bf89b7deaae06fd6e26e6e9d5306d/multiwidget?domain=ivideon.com",
				],
			},
		},
		{
			name: "CallRail",
			page: {
				resources: [
					"https://cdn.callrail.com/companies/922223585/8d7ef11b4bb59fa74f4d/12/swap.js",
				],
			},
		},
		{
			name: "MANGO OFFICE",
			page: { resources: ["https://widgets.mango-office.ru/widgets/mango.js"] },
		},
		{
			name: "UIS",
			page: {
				resources: [
					"https://app.uiscom.ru/static/cs.min.js?k=teVoDMM6ZVsMrvZLq_x3U6D4_tWTTmtK",
				],
			},
		},
		{
			name: "Infinity",
			page: {
				resources: [
					"https://script.infinity-tracking.com/infinitytrack.js?i=18312",
				],
			},
		},
		{
			name: "Infinity",
			page: {
				resources: [
					"https://script.infinity-tracking.com/inf_758.js?h=53d45b2864edf9e3191d",
				],
			},
		},
		{
			name: "Upscore",
			page: { resources: ["https://files.upscore.com/async/upScore.js"] },
		},
		{ name: "Upscore", page: { js: { "upScore.config": true } } },
		{
			name: "Kochava",
			page: {
				resources: [
					"https://assets.kochava.com/kochava.js/v2.2/kochava.min.js?c=0.9",
				],
			},
		},
		{
			name: "Kochava",
			page: { resources: ["https://cdn.sdk.kochava.com/3.6.1/measurement.js"] },
		},
		{
			name: "Singular",
			page: {
				resources: [
					"https://web-sdk-cdn.singular.net/singular-sdk/latest/singular-sdk.js",
				],
			},
		},
		{
			name: "Airbridge",
			page: {
				resources: ["https://static.airbridge.io/sdk/latest/airbridge.min.js"],
			},
		},
		{
			name: "Oracle Infinity",
			page: {
				resources: [
					"https://d.oracleinfinity.io/infy/acs/account/uiiyot1djz/js/business/odc.js",
				],
			},
		},
		{
			name: "Oracle Infinity",
			page: {
				resources: [
					"https://c.oracleinfinity.io/acs/account/wh3g12c3gg/js/java/odc.js",
				],
			},
		},
		{
			name: "Mather",
			page: {
				resources: [
					"https://js.matheranalytics.com/s/ma53098/964106900/ml.js?cb=1733",
				],
			},
		},
		{
			name: "Onclusive",
			page: { resources: ["https://px.airpr.com/airpr.js"] },
		},
		{
			name: "Trendemon",
			page: { resources: ["https://assets.trendemon.com/tag/trends.min.js"] },
		},
		{
			name: "Propensity",
			page: {
				resources: [
					"https://cdn.propensity.com/propensity/propensity_analytics.js",
				],
			},
		},
		{
			name: "RevSure",
			page: {
				resources: [
					"https://assets.revsure.cloud/static/global/js/rs-fpsdk.js",
				],
			},
		},
		{
			name: "ListenLoop",
			page: { resources: ["https://v2.listenloop.com/analytics.bundle.js"] },
		},
		{
			name: "lemlist",
			page: {
				resources: [
					"https://app.lemlist.com/api/visitors/tracking?k=x&t=tea_4MG3mkvMGoBCzsRMN",
				],
			},
		},
		{
			name: "Sales Marker",
			page: { resources: ["https://www.analytics.sales-marker.jp/"] },
		},
		{
			name: "AD EBiS",
			page: { resources: ["https://taj1.ebis.ne.jp/nyPGtBZv/cmt.js"] },
		},
		{
			name: "uSonar",
			page: {
				resources: [
					"https://cdn.cookie.sync.usonar.jp/live_acsess/e8550a4814c.js",
				],
			},
		},
		{
			name: "uSonar",
			page: {
				resources: ["https://apisonar.go.usonar.jp/liveaccess/js/call.js"],
			},
		},
		{
			name: "uSonar",
			page: { resources: ["https://apis.usonar.jp/alog/js2/alog.js"] },
		},
		{
			name: "b→dash",
			page: {
				resources: [
					"https://cdn.activity.smart-bdash.com/tag-manager/bd-o4n9st/btm.js",
				],
			},
		},
		{
			name: "KARTE",
			page: {
				resources: [
					"https://cdn-edge.karte.io/18969af45ee638f8ffefd53715dbb08f/edge.js",
				],
			},
		},
		{
			name: "KARTE",
			page: {
				resources: [
					"https://cdn-blocks.karte.io/203838fe36d843677cfaf24494289787/builder.js",
				],
			},
		},
		{
			name: "Promptwatch",
			page: { resources: ["https://ingest.promptwatch.com/js/client.min.js"] },
		},
		{
			name: "Lytics",
			page: {
				resources: [
					"https://c.lytics.io/api/tag/5f8f83d1b3d46b1ee9b9aca9d994a691/latest.min.js",
				],
			},
		},
		{
			name: "Bluecore",
			page: { resources: ["https://api.bluecore.com/triggermail.js/dyson.js"] },
		},
		{ name: "Simon AI", page: { js: { SimonData: "sd" } } },
		{
			name: "Simon AI",
			page: { resources: ["https://static.simonsignal.com/ihb"] },
		},
		{
			name: "Billy Grace",
			page: {
				resources: [
					"https://bgmin.cdn.billygrace.com/?t=1797167940000&v=0.2.0",
				],
			},
		},
		{ name: "Sensors Data", page: { js: { sensorsDataAnalytic201505: true } } },
		{ name: "Open Web Analytics", page: { js: { "OWA.loadedJsLibs": true } } },
		{ name: "Open Web Analytics", page: { js: { owa_cmds: true } } },
		{
			name: "Acquia Web Governance",
			page: {
				resources: ["https://app-script.monsido.com/v2/monsido-script.js"],
			},
		},
		{
			name: "Acquia Web Governance",
			page: {
				resources: ["https://cdn.monsido.com/tool/javascripts/monsido.js"],
			},
		},
		{ name: "Acquia Web Governance", page: { js: { _monsido: true } } },
		{ name: "IPMeta", page: { resources: ["https://ipmeta.io/plugin.js"] } },
		{
			name: "MaxMind GeoIP",
			page: {
				resources: ["https://geoip-js.com/js/apis/geoip2/v2.1/geoip2.js"],
			},
		},
		{
			name: "MaxMind GeoIP",
			page: {
				resources: ["https://js.maxmind.com/js/apis/geoip2/v2.1/geoip2.js"],
			},
		},
		{
			name: "ipify",
			page: {
				resources: [
					"https://api.ipify.org/?format=jsonp&callback=jQuery37109560106435053869_1797166301812",
				],
			},
		},
		{
			name: "Feathr",
			page: { resources: ["https://cdn.feathr.co/js/boomerang.min.js"] },
		},
		{
			name: "Feathr",
			page: {
				resources: [
					"https://polo.feathr.co/v1/accounts/64dbfcb659cf63b0ad8bfddb/pixel.js?pk=feathr",
				],
			},
		},
		{
			name: "Audiohook",
			page: {
				resources: [
					"https://js.audiohook.com/analytics.js?audiohookId=127611fa-3313-4731-b974-fb2dfcb7b210",
				],
			},
		},
		{ name: "INFOnline", page: { js: { "iom.setMultiIdentifier": true } } },
		{
			name: "INFOnline",
			page: {
				resources: [
					"https://data-d6e13c60e8.orf.at/iomm/latest/manager/base/es6/bundle.js",
				],
			},
		},
		{
			name: "Mindbox",
			page: { resources: ["https://api.s.mindbox.ru/scripts/v1/tracker.js"] },
		},
		{
			name: "Mindbox",
			page: {
				resources: [
					"https://web-static.mindbox.ru/js/byendpoint/rbc.js?_=5990548",
				],
			},
		},
		{
			name: "UserZoom",
			page: {
				resources: [
					"https://cdn5.userzoom.com/voc/files/A581E6A9A123EB11AA64DF5D6AB4A0EB/voc.js",
				],
			},
		},
		{
			name: "Sprig",
			page: { resources: ["https://cdn.sprig.com/shim.js?id=kgEKxiY_4yxQ"] },
		},
		{
			name: "Schema App",
			page: {
				resources: ["https://cdn.schemaapp.com/javascript/highlight.js"],
			},
		},
		{
			name: "WordLift",
			page: { resources: ["https://cloud.wordlift.io/app/bootstrap.js"] },
		},
		{
			name: "Milestone Schema Manager",
			page: {
				resources: [
					"https://schema.milestoneinternet.com/schema/js/msschemaloader_min.js",
				],
			},
		},
		{
			name: "Web Analytics Italia",
			page: {
				resources: ["https://ingestion.webanalytics.italia.it/matomo.js"],
			},
		},
		{
			name: "Glassbox",
			page: {
				resources: [
					"https://cdn.gbqofs.com/citi-na-prod/p/detector-dom.min.js",
				],
			},
		},
		{
			name: "Capture Higher Ed",
			page: { resources: ["https://cbe.capturehighered.net/cbe/cbe.js"] },
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "Histats",
			page: { resources: ["https://www.histats.com/js15.js"] },
		},
		{
			name: "ShinyStat",
			page: { resources: ["https://www.shinystat.com/js/main.js"] },
		},
		{
			name: "Snitcher",
			page: { resources: ["https://www.snitcher.com/js/radar.min.js"] },
		},
		{ name: "Koala", page: { resources: ["https://getkoala.com/v1/sdk.js"] } },
		{ name: "Leadsy", page: { resources: ["https://leadsy.ai/tag.js"] } },
		{
			name: "UserGems",
			page: { resources: ["https://www.usergems.com/js/main.js"] },
		},
		{ name: "Userled", page: { resources: ["https://www.userled.io/sdk.js"] } },
		{ name: "Reo.Dev", page: { resources: ["https://www.reo.dev/js/reo.js"] } },
		{
			name: "MadKudu",
			page: { resources: ["https://example.com/js/madkudu.min.js"] },
		},
		{
			name: "Inspectlet",
			page: { resources: ["https://example.com/js/inspectlet.js"] },
		},
		{
			name: "Beusable",
			page: { resources: ["https://www.beusable.net/js/main.js"] },
		},
		{
			name: "Ptengine",
			page: { resources: ["https://www.ptengine.jp/js/main.js"] },
		},
		{
			name: "Mieruca Heatmap",
			page: { resources: ["https://mieru-ca.com/js/mieruca-hm.js"] },
		},
		{ name: "Mieruca Heatmap", page: { js: { mieruca: true } } },
		{
			name: "Metricool",
			page: { resources: ["https://metricool.com/resources/be.js"] },
		},
		{
			name: "Roistat",
			page: { resources: ["https://roistat.com/js/counter.js"] },
		},
		{
			name: "CallRail",
			page: { resources: ["https://www.callrail.com/js/swap.js"] },
		},
		{
			name: "MANGO OFFICE",
			page: { resources: ["https://www.mango-office.ru/js/mango.js"] },
		},
		{
			name: "UIS",
			page: { resources: ["https://www.uiscom.ru/static/cs.min.js"] },
		},
		{
			name: "Infinity",
			page: { resources: ["https://www.infinity.co/js/infinitytrack.js"] },
		},
		{
			name: "Upscore",
			page: { resources: ["https://upscore.com/config/main.js"] },
		},
		{ name: "Upscore", page: { js: { upScore: true } } },
		{
			name: "Kochava",
			page: { resources: ["https://www.kochava.com/js/kochava.js"] },
		},
		{
			name: "Singular",
			page: { resources: ["https://www.singular.net/js/singular-sdk.js"] },
		},
		{
			name: "Airbridge",
			page: { resources: ["https://www.airbridge.io/sdk/airbridge.js"] },
		},
		{
			name: "Oracle Infinity",
			page: {
				resources: ["https://dc.oracleinfinity.io/v4/account/x/client/id"],
			},
		},
		{
			name: "Mather",
			page: { resources: ["https://www.mathereconomics.com/js/ml.js"] },
		},
		{
			name: "Onclusive",
			page: { resources: ["https://onclusive.com/airpr.js"] },
		},
		{
			name: "Trendemon",
			page: { resources: ["https://trendemon.com/tag/trends.js"] },
		},
		{
			name: "Propensity",
			page: { resources: ["https://www.propensity.com/propensity.js"] },
		},
		{
			name: "RevSure",
			page: { resources: ["https://www.revsure.ai/js/rs-fpsdk.js"] },
		},
		{
			name: "ListenLoop",
			page: { resources: ["https://listenloop.com/analytics.js"] },
		},
		{ name: "lemlist", page: { resources: ["https://app.lemlist.com/login"] } },
		{
			name: "Sales Marker",
			page: { resources: ["https://sales-marker.jp/js/main.js"] },
		},
		{
			name: "AD EBiS",
			page: { resources: ["https://www.ebis.ne.jp/js/cmt.js"] },
		},
		{
			name: "uSonar",
			page: { resources: ["https://usonar.co.jp/js/call.js"] },
		},
		{
			name: "b→dash",
			page: { resources: ["https://bdash-marketing.com/js/btm.js"] },
		},
		{ name: "KARTE", page: { resources: ["https://karte.io/js/edge.js"] } },
		{
			name: "Promptwatch",
			page: { resources: ["https://promptwatch.com/js/client.min.js"] },
		},
		{ name: "Lytics", page: { resources: ["https://c.lytics.io/cid/1"] } },
		{
			name: "Bluecore",
			page: { resources: ["https://www.bluecore.com/js/triggermail.js"] },
		},
		{
			name: "Simon AI",
			page: { resources: ["https://www.simon.ai/js/main.js"] },
		},
		{ name: "Simon AI", page: { js: { SimonData: "other" } } },
		{
			name: "Billy Grace",
			page: { resources: ["https://www.billygrace.com/js/bgmin.js"] },
		},
		{ name: "Sensors Data", page: { js: { sensorsData: true } } },
		{ name: "Open Web Analytics", page: { js: { OWA: true } } },
		{
			name: "Acquia Web Governance",
			page: { resources: ["https://monsido.com/js/main.js"] },
		},
		{ name: "Acquia Web Governance", page: { js: { monsido: true } } },
		{ name: "IPMeta", page: { resources: ["https://ipmeta.io/js/app.js"] } },
		{
			name: "MaxMind GeoIP",
			page: { resources: ["https://www.maxmind.com/js/geoip2.js"] },
		},
		{
			name: "ipify",
			page: { resources: ["https://www.ipify.org/?format=html"] },
		},
		{
			name: "Feathr",
			page: { resources: ["https://www.feathr.co/js/boomerang.min.js"] },
		},
		{
			name: "Audiohook",
			page: { resources: ["https://audiohook.com/analytics.js"] },
		},
		{
			name: "INFOnline",
			page: { resources: ["https://example.com/iomm/main.js"] },
		},
		{ name: "INFOnline", page: { js: { iom: true } } },
		{
			name: "Mindbox",
			page: { resources: ["https://mindbox.ru/js/tracker.js"] },
		},
		{
			name: "UserZoom",
			page: { resources: ["https://www.userzoom.com/files/main.js"] },
		},
		{ name: "Sprig", page: { resources: ["https://sprig.com/shim.js"] } },
		{
			name: "Schema App",
			page: {
				resources: ["https://www.schemaapp.com/wp-content/uploads/logo.png"],
			},
		},
		{
			name: "Schema App",
			page: { resources: ["https://example.com/javascript/highlight.js"] },
		},
		{
			name: "WordLift",
			page: { resources: ["https://wordlift.io/app/bootstrap.js"] },
		},
		{
			name: "WordLift",
			page: { resources: ["https://example.com/app/bootstrap.js"] },
		},
		{
			name: "Milestone Schema Manager",
			page: { resources: ["https://www.milestoneinternet.com/js/main.js"] },
		},
		{
			name: "Milestone Schema Manager",
			page: {
				resources: ["https://example.com/schema/js/msschemaloader_min.js"],
			},
		},
		{
			name: "Web Analytics Italia",
			page: { resources: ["https://example.com/matomo.js"] },
		},
		{
			name: "Web Analytics Italia",
			page: { resources: ["https://webanalytics.italia.it/js/app.js"] },
		},
		{
			name: "Glassbox",
			page: {
				resources: [
					"https://example.com/cdn.gbqofs.com/citi-na-prod/p/detector-dom.min.js",
				],
			},
		},
		{
			name: "Glassbox",
			page: { resources: ["https://www.glassbox.com/assets/app.js"] },
		},
		{
			name: "Capture Higher Ed",
			page: {
				resources: ["https://example.com/cbe.capturehighered.net/cbe/cbe.js"],
			},
		},
		{
			name: "Capture Higher Ed",
			page: { resources: ["https://www.capturehighered.com/assets/app.js"] },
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

test("Avo, econda, Froomle and Content Insights, from where they are told", () => {
	finds([
		{
			name: "Avo",
			page: { resources: ["https://api.avo.app/inspector/v1/track"] },
		},
		{
			name: "Avo",
			page: {
				resources: ["https://cdn.avo.app/inspector/inspector-v1.min.js"],
			},
		},
		{
			name: "econda",
			page: {
				resources: ["https://www.econda-monitor.de/l/000014d0/t/4366f6bc?v=4"],
			},
		},
		{ name: "econda", page: { js: { "emos3.defaults.siteid": true } } },
		{
			name: "Froomle",
			page: {
				resources: [
					"https://europe-west1.froomle.com/api/heute/recommendations/requests",
				],
			},
		},
		{
			name: "Froomle",
			page: {
				resources: [
					"https://cdn.jsdelivr.net/npm/@froomle/frontend-sdk@0.13.0/dist/froomle.global.js",
				],
			},
		},
		{
			name: "Smartocto",
			page: {
				resources: ["https://ingestion.contentinsights.com/p?a=&b=&c=Meduza"],
			},
		},
	]);
	// a file from the maker's own site, or another use of its name
	for (const { name, page: overrides } of [
		{ name: "Avo", page: { resources: ["https://www.avo.app/logo.svg"] } },
		{ name: "econda", page: { resources: ["https://www.econda.de/logo.svg"] } },
		{
			name: "Froomle",
			page: { resources: ["https://www.froomle.ai/logo.svg"] },
		},
		{
			name: "Smartocto",
			page: { resources: ["https://contentinsights.com/logo.svg"] },
		},
	]) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(!found.includes(name), name);
	}
});
