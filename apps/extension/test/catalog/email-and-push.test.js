import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("shops, help centers, forms, reviews and newsletters", () => {
	finds([
		{
			name: "WooCommerce",
			page: {
				resources: [
					"https://woocommerce.com/wp-content/plugins/woocommerce/assets/css/woocommerce.css",
				],
			},
		},
		{
			name: "Zendesk",
			page: { headers: { "x-zendesk-origin-server": "app-server-8dc6bdcbf" } },
		},
		{ name: "Zendesk", page: { js: { zE: true } } },
		{
			name: "Zendesk",
			page: { resources: ["https://static.zdassets.com/ekr/snippet.js?key=x"] },
		},
		{ name: "Tally", page: { js: { "Tally.openPopup": true } } },
		{
			name: "Tally",
			page: { resources: ["https://tally.so/widgets/embed.js"] },
		},
		{
			name: "Jotform",
			page: { resources: ["https://form.jotform.com/jsform/231234567890"] },
		},
		{ name: "HubSpot Forms", page: { js: { "hbspt.forms": true } } },
		{
			name: "HubSpot Forms",
			page: { resources: ["https://js.hsforms.net/forms/embed/v2.js"] },
		},
		{
			name: "Chili Piper",
			page: {
				resources: [
					"https://yotpo.chilipiper.com/concierge-js/cjs/concierge.js",
				],
			},
		},
		{
			name: "Trustpilot",
			page: { js: { "Trustpilot.loadFromElement": true } },
		},
		{
			name: "Trustpilot",
			page: {
				resources: [
					"https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js",
				],
			},
		},
		{ name: "Yotpo", page: { js: { yotpoWidgetsContainer: true } } },
		{
			name: "Yotpo",
			page: {
				resources: [
					"https://cdn-widgetsrepository.yotpo.com/v1/loader/MdtpPOdz",
				],
			},
		},
		{ name: "Klaviyo", page: { js: { klaviyoModulesObject: true } } },
		{
			name: "Klaviyo",
			page: {
				resources: ["https://static.klaviyo.com/onsite/js/x7dPEm/klaviyo.js"],
			},
		},
		{
			name: "Kit",
			page: { resources: ["https://jamesclear.ck.page/b856e89372/index.js"] },
		},
		{
			name: "Kit",
			page: { resources: ["https://jane.kit.com/3556f19e7f/index.js"] },
		},
		{
			name: "beehiiv",
			page: {
				resources: [
					"https://embeds.beehiiv.com/2437321d-52a5-4086-bceb-1550db1eed6d",
				],
			},
		},
		{ name: "OneSignal", page: { js: { __oneSignalSdkLoadCount: 1 } } },
		{
			name: "OneSignal",
			page: { resources: ["https://cdn.onesignal.com/sdks/OneSignalSDK.js"] },
		},
	]);
	// a WordPress site without the plugin is not a shop
	const resources = ["https://example.com/wp-content/plugins/akismet/a.js"];
	assert.ok(
		!names(detect(page({ resources }), technologies)).includes("WooCommerce"),
	);
});

test("MailerLite, from the script its forms load", () => {
	finds([
		{
			name: "MailerLite",
			page: { resources: ["https://assets.mailerlite.com/js/universal.js"] },
		},
		{
			name: "MailerLite",
			page: { js: { "ml.fn.renderPopupsAndPromotions": true } },
		},
	]);
	// a site's own function named ml, and a link to MailerLite's site
	const found = names(
		detect(
			page({
				js: { ml: true },
				resources: ["https://www.mailerlite.com/features"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("MailerLite"));
});

test("Brevo, from its tracker and its forms", () => {
	finds([
		{
			name: "Brevo",
			page: { resources: ["https://sibautomation.com/sa.js?key=abc123"] },
		},
		{ name: "Brevo", page: { js: { "Brevo.identify": true } } },
		{
			name: "Brevo",
			page: { resources: ["https://0466f5a9.sibforms.com/serve/MUIFAN44Q"] },
		},
	]);
	// the queue a site sets before the tracker loads, and Brevo's own pages
	const found = names(
		detect(
			page({
				js: { Brevo: true, "Brevo.push": true },
				resources: [
					"https://corp-backend.brevo.com/wp-content/uploads/logo.svg",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Brevo"));
});

test("Mailchimp, from the script a site's account loads", () => {
	finds([
		{
			name: "Mailchimp",
			page: {
				resources: [
					"https://chimpstatic.com/mcjs-connected/js/users/255057cc391ca0f/abc.js",
				],
			},
		},
	]);
	// Mailchimp's own pages and a link to its site
	const found = names(
		detect(
			page({ resources: ["https://mailchimp.com/features/signup-forms/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Mailchimp"));
});

// a second batch from the same count of outside hosts
test("Pushly, from their scripts and calls", () => {
	finds([
		{
			name: "Pushly",
			page: {
				resources: [
					"https://cdn.p-n.io/pushly-sdk.min.js?domain_key=NIFsWPNzsZNSNlLShDZWAncrNdNETgtvAlfG",
				],
			},
		},
	]);
});

test("Pushly is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://pushly.com/"] }), technologies),
	);
	assert.ok(!found.includes("Pushly"), found.join(", "));
});

// a third batch from the same count of outside hosts
test("Boomtrain, from their scripts and calls", () => {
	finds([
		{
			name: "Boomtrain",
			page: {
				resources: [
					"https://cdn.boomtrain.com/p13n/pmc-deadline-hollywood/p13n.min.js",
				],
			},
		},
	]);
});

test("Boomtrain is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://boomtrain.com/"] }), technologies),
	);
	assert.ok(!found.includes("Boomtrain"), found.join(", "));
});

test("MoEngage, WebEngage, ActiveCampaign, Customer.io and Emarsys, from their scripts and globals", () => {
	const from = (...resources) => ({ resources });
	finds([
		{
			name: "MoEngage",
			page: from(
				"https://cdn.moengage.com/release/dc_2/moe_webSdk.min.latest.js",
			),
		},
		{
			name: "MoEngage",
			page: from("https://cdn.moengage.com/webpush/moe_webSdk.min.latest.js"),
		},
		{ name: "MoEngage", page: { js: { "Moengage.getSdkVersion": true } } },
		{
			name: "WebEngage",
			page: from("https://ssl.widgets.webengage.com/js/webengage-min-v-6.0.js"),
		},
		{
			name: "ActiveCampaign",
			page: from("https://diffuser-cdn.app-us1.com/diffuser/diffuser.js"),
		},
		{
			name: "ActiveCampaign",
			page: from(
				"https://prism.app-us1.com/?a=478502367&u=https%3A%2F%2Fwww.speedtest.net%2F",
			),
		},
		{
			name: "ActiveCampaign",
			page: from("https://mbyoastbv.activehosted.com/f/embed.php?id=44"),
		},
		{
			name: "ActiveCampaign",
			page: from(
				"https://example.com/wp-content/plugins/activecampaign-subscription-forms/site_tracking.js?ver=7.2",
			),
		},
		{
			name: "Customer.io",
			page: from("https://assets.customer.io/assets/track-eu.js"),
		},
		{
			name: "Customer.io",
			page: from("https://assets.customer.io/assets/in-app.js"),
		},
		{
			name: "Customer.io",
			page: from(
				"https://cdp.customer.io/v1/analytics-js/snippet/dbf32ad527c3ea9ea171/analytics.min.js",
			),
		},
		{
			name: "Customer.io",
			page: from(
				"https://cdp-eu.customer.io/v1/projects/556d5dfb93f675808ff8/settings",
			),
		},
		{
			name: "Emarsys",
			page: from(
				"https://cdn.scarabresearch.com/js/1DB03320839888D3/scarab-v2.js",
			),
		},
		{
			name: "Emarsys",
			page: from(
				"https://assets.emarsys.net/web-emarsys-sdk/4.5.0/web-emarsys-sdk.js",
			),
		},
		{ name: "Emarsys", page: { js: { "Scarab.setMerchantId": true } } },
	]);
});

test("look-alikes of MoEngage, WebEngage, ActiveCampaign, Customer.io and Emarsys claim none of them", () => {
	const none = [
		"MoEngage",
		"WebEngage",
		"ActiveCampaign",
		"Customer.io",
		"Emarsys",
	];
	const found = names(
		detect(
			page({
				resources: [
					// logos of a tool a company works with, and the tools' own pages
					"https://www.branch.io/wp-content/uploads/2026/02/moengage-logo.svg",
					"https://cdn.fcglcdn.com/brainbees/php/js/internalwebengage.min.js",
					"https://www.activecampaign.com/dist/favicon-32x32.png",
					"https://customer.io/_next/static/css/5a0b11bab9905672.css",
					"https://emarsys.com/favicon.ico",
				],
				// the queues and settings a site writes before a script loads
				js: { vgo: true, _cio: true, ScarabQueue: true, moe: true },
				script: scripts(
					'e.webengage="webengage",e.moengage="moengage",{"customer.io":1,"scarabresearch.com":1,"app-us1.com":1}',
				),
				html: "<p>Move from ActiveCampaign, Customer.io or Emarsys.</p>",
			}),
			technologies,
		),
	).filter((name) => none.includes(name));
	assert.deepEqual(found, []);
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "CleverPush",
			page: {
				resources: [
					"https://static.cleverpush.com/channel/loader/4Dc5cYweSTjQ74PY5.js",
				],
			},
		},
		{
			name: "PushPushGo",
			page: {
				resources: [
					"https://s-eu-1.pushpushgo.com/js/67f90b52c84b017524baf0a8.js",
				],
			},
		},
		{
			name: "WonderPush",
			page: {
				resources: [
					"https://cdn.by.wonderpush.com/sdk/1.1.49.0/wonderpush.min.js",
				],
			},
		},
		{
			name: "Batch",
			page: { resources: ["https://via.batch.com/v4/bootstrap.min.js"] },
		},
		{ name: "Batch", page: { js: { batchSDK: true } } },
		{
			name: "PushAlert",
			page: {
				resources: [
					"https://cdn.pushalert.co/integrate_7e0b1c3410bba9efa0515a61d385a8a0.js",
				],
			},
		},
		{
			name: "PushEngage",
			page: {
				resources: [
					"https://clientcdn.pushengage.com/sdks/pushengage-web-sdk.js",
				],
			},
		},
		{
			name: "Subscribers",
			page: {
				resources: ["https://cdn.subscribers.com/assets/subscribers.js"],
			},
		},
		{
			name: "Feedify",
			page: {
				resources: ["https://cdn.feedify.net/getjs/feedbackembad-min-3.0.js"],
			},
		},
		{
			name: "Aimtell",
			page: {
				resources: ["https://cdn.aimtell.com/trackpush/trackpush.min.js"],
			},
		},
		{
			name: "iZooto",
			page: {
				resources: [
					"https://cdn.izooto.com/scripts/c9f8d2b38118e02a670466b9dde70a81902a4383.js",
				],
			},
		},
		{
			name: "Gravitec",
			page: {
				resources: [
					"https://cdn.gravitec.net/storage/c7f46f75bfb52ede8977582903c836c8/client.js",
				],
			},
		},
		{
			name: "Netmera",
			page: {
				resources: [
					"https://ntm.netmera-web.com/container/analytic-web-milliyet.js",
				],
			},
		},
		{
			name: "D·engage",
			page: {
				resources: [
					"https://pcdn.dengage.com/p/push/266/ef6c4826-d0e6-c289-dcb8-1ab05fd25f82/dengage_sdk_loader.js",
				],
			},
		},
		{ name: "Appier", page: { resources: ["https://jscdn.appier.net/aa.js"] } },
		{
			name: "Appier",
			page: {
				resources: ["https://apnjp.c.appier.net/pb/0wHT9JDiP3SOXZd/pb.js"],
			},
		},
		{
			name: "Optimove",
			page: { resources: ["https://sdk.optimove.net/websdk/"] },
		},
		{
			name: "Acoustic",
			page: {
				resources: ["https://www.sc.pages03.net/lp/static/js/iMAWebCookie.js"],
			},
		},
		{
			name: "Higher Logic Thrive Marketing",
			page: { resources: ["https://cdn.informz.net/web_trk/sp.js"] },
		},
		{
			name: "govDelivery",
			page: {
				resources: ["https://content.govdelivery.com/overlay/js/18563.js"],
			},
		},
		{
			name: "Movable Ink",
			page: { resources: ["https://dhfm3psl.micpn.com/p/js/1.js"] },
		},
		{
			name: "SparkLoop",
			page: { resources: ["https://js.sparkloop.app/team_d05f5749d84d.js"] },
		},
		{
			name: "Likr",
			page: { resources: ["https://avivid.likr.tw/api/subscribe_core.min.js"] },
		},
		{
			name: "Adrenalead",
			page: { resources: ["https://notifpush.com/scripts/nadz-sdk.js"] },
		},
		{
			name: "NeverBounce",
			page: {
				resources: ["https://cdn.neverbounce.com/widget/dist/NeverBounce.js"],
			},
		},
		{
			name: "Movable Ink Da Vinci",
			page: { resources: ["https://track.coherentpath.com/v1/track.js"] },
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "CleverPush",
			page: {
				resources: [
					"https://example.com/static.cleverpush.com/channel/loader/4Dc5cYweSTjQ74PY5.js",
				],
			},
		},
		{
			name: "CleverPush",
			page: { resources: ["https://cleverpush.com/assets/app.js"] },
		},
		{
			name: "PushPushGo",
			page: {
				resources: [
					"https://example.com/s-eu-1.pushpushgo.com/js/67f90b52c84b017524baf0a8.js",
				],
			},
		},
		{
			name: "PushPushGo",
			page: { resources: ["https://pushpushgo.com/assets/app.js"] },
		},
		{
			name: "WonderPush",
			page: {
				resources: [
					"https://example.com/cdn.by.wonderpush.com/sdk/1.1.49.0/wonderpush.min.js",
				],
			},
		},
		{
			name: "WonderPush",
			page: { resources: ["https://www.wonderpush.com/assets/app.js"] },
		},
		{
			name: "Batch",
			page: {
				resources: ["https://example.com/via.batch.com/v4/bootstrap.min.js"],
			},
		},
		{ name: "Batch", page: { resources: ["https://batch.com/assets/app.js"] } },
		{
			name: "PushAlert",
			page: {
				resources: [
					"https://example.com/cdn.pushalert.co/integrate_7e0b1c3410bba9efa0515a61d385a8a0.js",
				],
			},
		},
		{
			name: "PushAlert",
			page: { resources: ["https://pushalert.co/assets/app.js"] },
		},
		{
			name: "PushEngage",
			page: {
				resources: [
					"https://example.com/clientcdn.pushengage.com/sdks/pushengage-web-sdk.js",
				],
			},
		},
		{
			name: "PushEngage",
			page: { resources: ["https://www.pushengage.com/assets/app.js"] },
		},
		{
			name: "Subscribers",
			page: {
				resources: [
					"https://example.com/cdn.subscribers.com/assets/subscribers.js",
				],
			},
		},
		{
			name: "Subscribers",
			page: { resources: ["https://subscribers.com/assets/app.js"] },
		},
		{
			name: "Feedify",
			page: {
				resources: [
					"https://example.com/cdn.feedify.net/getjs/feedbackembad-min-3.0.js",
				],
			},
		},
		{
			name: "Feedify",
			page: { resources: ["https://feedify.net/assets/app.js"] },
		},
		{
			name: "Aimtell",
			page: {
				resources: [
					"https://example.com/cdn.aimtell.com/trackpush/trackpush.min.js",
				],
			},
		},
		{
			name: "Aimtell",
			page: { resources: ["https://aimtell.com/assets/app.js"] },
		},
		{
			name: "iZooto",
			page: {
				resources: [
					"https://example.com/cdn.izooto.com/scripts/c9f8d2b38118e02a670466b9dde70a81902a4383.js",
				],
			},
		},
		{
			name: "iZooto",
			page: { resources: ["https://izooto.com/assets/app.js"] },
		},
		{
			name: "Gravitec",
			page: {
				resources: [
					"https://example.com/cdn.gravitec.net/storage/c7f46f75bfb52ede8977582903c836c8/client.js",
				],
			},
		},
		{
			name: "Gravitec",
			page: { resources: ["https://gravitec.net/assets/app.js"] },
		},
		{
			name: "Netmera",
			page: {
				resources: [
					"https://example.com/ntm.netmera-web.com/container/analytic-web-milliyet.js",
				],
			},
		},
		{
			name: "Netmera",
			page: { resources: ["https://netmera.com/assets/app.js"] },
		},
		{
			name: "D·engage",
			page: {
				resources: [
					"https://example.com/pcdn.dengage.com/p/push/266/ef6c4826-d0e6-c289-dcb8-1ab05fd25f82/dengage_sdk_loader.js",
				],
			},
		},
		{
			name: "D·engage",
			page: { resources: ["https://dengage.com/assets/app.js"] },
		},
		{
			name: "Appier",
			page: { resources: ["https://gocm.c.appier.net/pubmatic?uid=abc"] },
		},
		{
			name: "Appier",
			page: { resources: ["https://example.com/jscdn.appier.net/aa.js"] },
		},
		{
			name: "Appier",
			page: { resources: ["https://www.appier.com/assets/app.js"] },
		},
		{
			name: "Optimove",
			page: { resources: ["https://example.com/sdk.optimove.net/websdk/"] },
		},
		{
			name: "Optimove",
			page: { resources: ["https://www.optimove.com/assets/app.js"] },
		},
		{
			name: "Acoustic",
			page: {
				resources: [
					"https://example.com/www.sc.pages03.net/lp/static/js/iMAWebCookie.js",
				],
			},
		},
		{
			name: "Acoustic",
			page: { resources: ["https://www.acoustic.com/assets/app.js"] },
		},
		{
			name: "Higher Logic Thrive Marketing",
			page: {
				resources: ["https://example.com/cdn.informz.net/web_trk/sp.js"],
			},
		},
		{
			name: "Higher Logic Thrive Marketing",
			page: { resources: ["https://www.higherlogic.com/assets/app.js"] },
		},
		{
			name: "govDelivery",
			page: {
				resources: [
					"https://example.com/content.govdelivery.com/overlay/js/18563.js",
				],
			},
		},
		{
			name: "govDelivery",
			page: { resources: ["https://granicus.com/assets/app.js"] },
		},
		{
			name: "Movable Ink",
			page: { resources: ["https://dhfm3psl.micpn.com/p/cp/abc/i.gif"] },
		},
		{
			name: "Movable Ink",
			page: { resources: ["https://example.com/dhfm3psl.micpn.com/p/js/1.js"] },
		},
		{
			name: "Movable Ink",
			page: { resources: ["https://movableink.com/assets/app.js"] },
		},
		{
			name: "SparkLoop",
			page: {
				resources: [
					"https://example.com/js.sparkloop.app/team_d05f5749d84d.js",
				],
			},
		},
		{
			name: "SparkLoop",
			page: { resources: ["https://sparkloop.app/assets/app.js"] },
		},
		{
			name: "Likr",
			page: {
				resources: [
					"https://example.com/avivid.likr.tw/api/subscribe_core.min.js",
				],
			},
		},
		{
			name: "Likr",
			page: { resources: ["https://www.avividai.com/assets/app.js"] },
		},
		{
			name: "Adrenalead",
			page: {
				resources: ["https://example.com/notifpush.com/scripts/nadz-sdk.js"],
			},
		},
		{
			name: "Adrenalead",
			page: { resources: ["https://adrenalead.com/assets/app.js"] },
		},
		{
			name: "NeverBounce",
			page: {
				resources: [
					"https://example.com/cdn.neverbounce.com/widget/dist/NeverBounce.js",
				],
			},
		},
		{
			name: "NeverBounce",
			page: { resources: ["https://www.neverbounce.com/assets/app.js"] },
		},
		{
			name: "Movable Ink Da Vinci",
			page: {
				resources: ["https://example.com/track.coherentpath.com/v1/track.js"],
			},
		},
		{
			name: "Movable Ink Da Vinci",
			page: { resources: ["https://movableink.com/assets/app.js"] },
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

test("CoreMedia Engagement Cloud and indigitall, from their services", () => {
	finds([
		{
			name: "CoreMedia Engagement Cloud",
			page: {
				resources: ["https://cdn.engagement.coremedia.cloud/cmec_we2.js"],
			},
		},
		{
			name: "CoreMedia Engagement Cloud",
			page: {
				resources: [
					"https://p.ca.engagement.coremedia.cloud/api/public/geolocation/7z2mkcK41C/",
				],
			},
		},
		{ name: "indigitall", page: { js: { "indigitall.deviceGet": true } } },
		{
			name: "indigitall",
			page: {
				resources: [
					"https://am1.device-api.indigitall.com/v1/device?appKey=3f9ff92b",
				],
			},
		},
	]);
	// a file from the maker's own site, or another use of its name
	for (const { name, page: overrides } of [
		{
			name: "CoreMedia Engagement Cloud",
			page: { resources: ["https://www.coremedia.com/logo.svg"] },
		},
		{
			name: "indigitall",
			page: { resources: ["https://indigitall.com/logo.svg"] },
		},
	]) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(!found.includes(name), name);
	}
});
