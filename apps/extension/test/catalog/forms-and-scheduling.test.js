import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("Marketo's tracker and its forms, each from its own script", () => {
	finds([
		{
			name: "Marketo",
			page: { resources: ["https://munchkin.marketo.net/munchkin.js"] },
		},
		{ name: "Marketo", page: { js: { "Munchkin.init": true } } },
		{
			name: "Marketo Forms",
			page: {
				resources: ["https://pages.example.com/js/forms2/js/forms2.min.js"],
			},
		},
		{ name: "Marketo Forms", page: { js: { "MktoForms2.loadForm": true } } },
	]);
	const tracker = names(
		detect(
			page({ resources: ["https://munchkin.marketo.net/munchkin.js"] }),
			technologies,
		),
	);
	assert.ok(!tracker.includes("Marketo Forms"), tracker.join(", "));
});

test("video players, chat, scheduling, surveys and messaging", () => {
	finds([
		{
			name: "Brightcove",
			page: {
				resources: [
					"https://players.brightcove.net/6232633676001/bVxoAYQdS_default/index.min.js",
				],
			},
		},
		{
			name: "JW Player",
			version: "8.30.1",
			page: {
				js: {
					"jwplayer.version":
						"8.30.1+commercial_master.549.hls.js@1.4.10.jwplayer@mono",
				},
			},
		},
		{
			name: "Qualified",
			page: {
				resources: [
					"https://js.qualified.com/qualified.js?token=zCnvhQFqeieM7u15",
				],
			},
		},
		{
			name: "Gladly",
			page: {
				resources: [
					"https://cdn.gladly.com/chat-sdk/widget.js?q=1795993004394",
				],
			},
		},
		{
			name: "Calendly",
			page: {
				resources: ["https://assets.calendly.com/assets/external/widget.js"],
			},
		},
		{
			name: "Calendly",
			page: {
				resources: [
					"https://calendly.com/d/cxdh-4sc-qb6/call-with-aspen-admissions?embed_domain=aspenacademy.finalsite.com&embed_type=Inline",
				],
			},
		},
		{
			name: "Formspree",
			page: { dom: { 'form[action^="https://formspree.io/f/"]|': true } },
		},
		{
			name: "Qualtrics",
			page: {
				resources: [
					"https://znbcr1fe9iqohckzz-aetnadigital.siteintercept.qualtrics.com/WRSiteInterceptEngine/?Q_ZID=ZN_bCr1Fe9iQOHCKzz",
				],
			},
		},
		{
			name: "Braze",
			version: "6.2",
			page: {
				resources: ["https://js.appboycdn.com/web-sdk/6.2/braze.min.js"],
			},
		},
		{
			name: "Braze",
			page: { resources: ["https://sdk.iad-05.braze.com/api/v3/data/"] },
		},
	]);
});

test("Typeform, from its embed script", () => {
	finds([
		{ name: "Typeform", page: { js: { "tf.createSidetab": true } } },
		{
			name: "Typeform",
			page: { resources: ["https://embed.typeform.com/next/embed.js"] },
		},
	]);
	// TensorFlow.js also sets window.tf, and a link to a form loads nothing
	const found = names(
		detect(
			page({
				js: { "tf.version": "4.22.0" },
				html: '<a href="https://form.typeform.com/to/abc123">Sign up</a>',
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Typeform"));
});

// rudderstack.com's code sends its form to Basin's endpoint
test("Basin from a form sent to its endpoint", () => {
	finds([
		{
			name: "Basin",
			page: { dom: { 'form[action^="https://usebasin.com/f/"]|': true } },
		},
		{
			name: "Basin",
			page: {
				script: scripts(
					'await fetch(`https://usebasin.com/f/${e}`,{method:"post",body:JSON.stringify(t)})',
				),
			},
		},
	]);
	// a link to Basin's own site
	const found = names(
		detect(
			page({
				resources: ["https://usebasin.com/pricing"],
				script: scripts('const help="https://usebasin.com/docs"'),
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Basin"));
});

// a fourth batch from the same count of outside hosts
test("Digioh, OptinMonster, from their scripts and calls", () => {
	finds([
		{
			name: "Digioh",
			page: {
				resources: [
					"https://www.lightboxcdn.com/vendor/474a4045-633c-42d5-8a01-35be527d3b9a/lightbox_inline.js",
				],
			},
		},
		{
			name: "OptinMonster",
			page: { resources: ["https://a.omappapi.com/app/js/api.min.js"] },
		},
	]);
});

test("Digioh is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: ["https://www.lightboxcdn.com/static/fb_lightbox.1.2.3.css"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Digioh"), found.join(", "));
});

test("OptinMonster is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://a.omappapi.com/app/js/api.min.css"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("OptinMonster"), found.join(", "));
});

test("form and popup apps, from their files and the globals they set", () => {
	finds([
		{ name: "Shopify Forms", page: { js: { ShopifyForms: true } } },

		{
			name: "Hulk Form Builder",
			page: {
				resources: [
					"https://formbuilder.hulkapps.com/skeletopapp.js?shop=example.myshopify.com",
				],
			},
		},
		{ name: "Hulk Form Builder", page: { js: { hulkFormBuilder: true } } },
		{
			name: "Powerful Contact Form Builder",
			page: { js: { globoFormbuilder: true } },
		},
		{
			name: "Getsitecontrol",
			page: { resources: ["https://l.getsitecontrol.com/xwk62237.js"] },
		},
		{
			name: "Getsitecontrol",
			page: {
				resources: ["https://widgets.getsitecontrol.com/94230/script.js"],
			},
		},
		{ name: "Getsitecontrol", page: { js: { GSC_COUNTDOWN_WIDGETS: true } } },
	]);
});

test("another app's forms are not those apps", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://cdn.shopify.com/extensions/01a28388-b515-7d06-a7f1-cb2d507c2942/forms-12/assets/app.js",
					"https://cdn.shopify.com/extensions/01a28388-b515-7d06-a7f1-cb2d507c2942/form-builder-12/assets/form-builder-script.js",
					"https://shop.example/modules/powerfulformgenerator/views/js/contact-form-enhanced.js",
					"https://getsitecontrol.com/images/logo.svg",
				],
				js: {},
			}),
			technologies,
		),
	);
	for (const name of [
		"Shopify Forms",
		"Hulk Form Builder",
		"Powerful Contact Form Builder",
		"Getsitecontrol",
	])
		assert.ok(!found.includes(name), name);
});

test("Zoho Forms, from a form it hosts and the script beside it", () => {
	finds([
		{
			name: "Zoho Forms",
			page: {
				resources: [
					"https://forms.zohopublic.com/corporaciontelecampus/form/PROGRAMAS/formperma/VUHjqKwPaVdi",
				],
			},
		},
		{
			name: "Zoho Forms",
			page: { resources: ["https://forms.zoho.com/js/zf_gclid.js"] },
		},
	]);
	// Zoho's other tools
	const found = names(
		detect(
			page({
				resources: [
					"https://salesiq.zohopublic.com/widget",
					"https://crm.zoho.com/crm/javascript/zcga.js",
					"https://ma.zoho.com/hub/js/WebsiteAutomation.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Zoho Forms"), found.join(", "));
});

test("Unbounce, from the account's script or the bundle it loads", () => {
	finds([
		{
			name: "Unbounce",
			page: {
				resources: ["https://98b8a73955ab4a12b10e414798039ea3.js.ubembed.com/"],
			},
		},
		{
			name: "Unbounce",
			page: {
				resources: [
					"https://assets.ubembed.com/universalscript/releases/v0.189.0/bundle.js",
				],
			},
		},
	]);
	// its logo in a list of integrations, Hotjar's setting for it, which every
	// site with Hotjar carries, and a cookie banner that names its host
	const found = names(
		detect(
			page({
				resources: ["https://example.com/logos/unbounce.png"],
				js: { "hjSiteSettings.integrations.unbounce": true },
				html: "<div>canva.com<br>js.ubembed.com<br>linkedin.com</div>",
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Unbounce"), found.join(", "));
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "LeanData",
			page: {
				resources: ["https://cdn.leandata.com/js-snippet/ld-book-v2.js"],
			},
		},
		{
			name: "UX Feedback",
			page: { resources: ["https://cdn.uxfeedback.ru/6.13.0/widget.js"] },
		},
		{
			name: "Netigate Digital",
			page: { resources: ["https://deploy.mopinion.com/js/pastease.js"] },
		},
		{
			name: "Qualaroo",
			page: { resources: ["https://cl.qualaroo.com/ki.js/75336/hEg.js"] },
		},
		{
			name: "iPerceptions",
			page: { resources: ["https://universal.iperceptions.com/wrapper.js"] },
		},
		{
			name: "Iterate",
			page: { resources: ["https://platform.iteratehq.com/loader.js"] },
		},
		{
			name: "Forsta Digital Feedback",
			page: {
				resources: [
					"https://digitalfeedback.euro.confirmit.com/api/digitalfeedback/static/v34/intercept-survey.js",
				],
			},
		},
		{
			name: "Popupsmart",
			page: { resources: ["https://cdn.popupsmart.com/bundle.js"] },
		},
		{ name: "Poptin", page: { resources: ["https://cdn.popt.in/pixel.js"] } },
		{
			name: "Hello Bar",
			page: { resources: ["https://my.hellobar.com/modules-v2.js"] },
		},
		{
			name: "Sleeknote",
			page: {
				resources: ["https://sleeknotecustomerscripts.sleeknote.com/39950.js"],
			},
		},
		{
			name: "Formstack",
			page: { resources: ["https://www.formstack.com/js/fsa.js"] },
		},
		{
			name: "Formstack",
			page: {
				resources: [
					"https://degovforms.formstack.com/forms/js.php/portal_feedback",
				],
			},
		},
		{ name: "POWR", page: { resources: ["https://www.powr.io/powr.js"] } },
		{
			name: "Upsellit",
			page: { resources: ["https://www.upsellit.com/active/aaa.jsp"] },
		},
		{
			name: "SaleCycle",
			page: {
				resources: ["https://s.salecycle.com/dyson_group_one/bundle.js"],
			},
		},
		{
			name: "Recurly Engage",
			page: {
				resources: [
					"https://2e5567a8-b7dd-4f2f-b97e-e43268059a3a.redfastlabs.com/assets/redfast.js",
				],
			},
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "LeanData",
			page: { resources: ["https://www.leandata.com/js/ld-book.js"] },
		},
		{
			name: "UX Feedback",
			page: {
				resources: ["https://example.com/cdn.uxfeedback.ru/6.13.0/widget.js"],
			},
		},
		{
			name: "UX Feedback",
			page: { resources: ["https://uxfeedback.ru/assets/app.js"] },
		},
		{
			name: "Netigate Digital",
			page: {
				resources: ["https://example.com/deploy.mopinion.com/js/pastease.js"],
			},
		},
		{
			name: "Netigate Digital",
			page: { resources: ["https://mopinion.com/assets/app.js"] },
		},
		{
			name: "Qualaroo",
			page: {
				resources: ["https://example.com/cl.qualaroo.com/ki.js/75336/hEg.js"],
			},
		},
		{
			name: "Qualaroo",
			page: { resources: ["https://qualaroo.com/assets/app.js"] },
		},
		{
			name: "iPerceptions",
			page: {
				resources: [
					"https://example.com/universal.iperceptions.com/wrapper.js",
				],
			},
		},
		{
			name: "iPerceptions",
			page: { resources: ["https://emplifi.io/assets/app.js"] },
		},
		{
			name: "Iterate",
			page: {
				resources: ["https://example.com/platform.iteratehq.com/loader.js"],
			},
		},
		{
			name: "Iterate",
			page: { resources: ["https://iteratehq.com/assets/app.js"] },
		},
		{
			name: "Forsta Digital Feedback",
			page: {
				resources: [
					"https://example.com/digitalfeedback.euro.confirmit.com/api/digitalfeedback/static/v34/intercept-survey.js",
				],
			},
		},
		{
			name: "Forsta Digital Feedback",
			page: { resources: ["https://www.forsta.com/assets/app.js"] },
		},
		{
			name: "Popupsmart",
			page: { resources: ["https://example.com/cdn.popupsmart.com/bundle.js"] },
		},
		{
			name: "Popupsmart",
			page: { resources: ["https://popupsmart.com/assets/app.js"] },
		},
		{
			name: "Poptin",
			page: { resources: ["https://example.com/cdn.popt.in/pixel.js"] },
		},
		{
			name: "Poptin",
			page: { resources: ["https://www.poptin.com/assets/app.js"] },
		},
		{
			name: "Hello Bar",
			page: {
				resources: ["https://example.com/my.hellobar.com/modules-v2.js"],
			},
		},
		{
			name: "Hello Bar",
			page: { resources: ["https://www.hellobar.com/assets/app.js"] },
		},
		{
			name: "Sleeknote",
			page: {
				resources: [
					"https://example.com/sleeknotecustomerscripts.sleeknote.com/39950.js",
				],
			},
		},
		{
			name: "Sleeknote",
			page: { resources: ["https://sleeknote.com/assets/app.js"] },
		},
		{
			name: "Formstack",
			page: { resources: ["https://www.formstack.com/assets/site.js"] },
		},
		{
			name: "Formstack",
			page: { resources: ["https://example.com/www.formstack.com/js/fsa.js"] },
		},
		{
			name: "Formstack",
			page: { resources: ["https://www.formstack.com/assets/app.js"] },
		},
		{
			name: "POWR",
			page: { resources: ["https://example.com/www.powr.io/powr.js"] },
		},
		{
			name: "POWR",
			page: { resources: ["https://www.powr.io/assets/app.js"] },
		},
		{
			name: "Upsellit",
			page: {
				resources: ["https://example.com/www.upsellit.com/active/aaa.jsp"],
			},
		},
		{
			name: "Upsellit",
			page: { resources: ["https://us.upsellit.com/assets/app.js"] },
		},
		{
			name: "SaleCycle",
			page: {
				resources: [
					"https://example.com/s.salecycle.com/dyson_group_one/bundle.js",
				],
			},
		},
		{
			name: "SaleCycle",
			page: { resources: ["https://www.salecycle.com/assets/app.js"] },
		},
		{
			name: "Recurly Engage",
			page: {
				resources: [
					"https://example.com/2e5567a8-b7dd-4f2f-b97e-e43268059a3a.redfastlabs.com/assets/redfast.js",
				],
			},
		},
		{
			name: "Recurly Engage",
			page: { resources: ["https://recurly.com/assets/app.js"] },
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

test("Cal.com from its booking widget, not from a link to a booking page", () => {
	finds([
		// goldsky.com's home page, and nestcontent.com/book-a-call
		{
			name: "Cal.com",
			page: { resources: ["https://app.cal.com/embed/embed.js"] },
		},
		{
			name: "Cal.com",
			page: {
				resources: [
					"https://app.cal.com/robin-laires/embed?layout=month_view&embedType=inline&ui.color-scheme=light&embed=book-a-call",
				],
			},
		},
		{ name: "Cal.com", page: { js: { "Cal.fingerprint": "09b6bc7" } } },
	]);
	for (const overrides of [
		// as databar.ai and notte.cc link to theirs
		{ html: '<a href="https://cal.com/team/notte/demo">Book a demo</a>' },
		// a picture from its host, its own site, and another site's embed
		{ resources: ["https://app.cal.com/api/avatar/12cc6ce3.png"] },
		{ resources: ["https://cal.com/landing/logo.svg"] },
		{ resources: ["https://app.mycal.com/embed/embed.js"] },
		// a calendar of a site's own under the same name
		{ js: { Cal: true } },
	]) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(!found.includes("Cal.com"), JSON.stringify(overrides));
	}
});

test("Localist, from its calendar", () => {
	finds([
		{
			name: "Localist",
			page: {
				resources: [
					"https://localist-images.azureedge.net/photos/539023/square_300/54ebbd.jpg",
				],
			},
		},
		{
			name: "Localist",
			page: {
				resources: [
					"https://ucsd.enterprise.localist.com/api/2/events?days=365",
				],
			},
		},
		{ name: "Localist", page: { dom: { ".localist-widget|": true } } },
	]);
	// a file from the maker's own site, or another use of its name
	for (const { name, page: overrides } of [
		{
			name: "Localist",
			page: { resources: ["https://www.localist.com/logo.svg"] },
		},
	]) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(!found.includes(name), name);
	}
});
