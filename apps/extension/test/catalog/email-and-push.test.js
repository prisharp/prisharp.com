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
