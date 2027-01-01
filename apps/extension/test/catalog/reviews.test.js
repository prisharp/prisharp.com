import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("review widgets, from their scripts and the globals they set", () => {
	finds([
		{
			name: "Loox",
			page: {
				resources: [
					"https://loox.io/widget/CYUE8vPx6p/loox.1680126205927.js?shop=example.myshopify.com",
				],
			},
		},
		{ name: "Loox", page: { js: { __looxLoaded: true } } },
		{
			name: "Okendo",
			page: {
				resources: [
					"https://cdn-static.okendo.io/reviews-widget-plus/js/okendo-reviews.js",
				],
			},
		},
		{ name: "Okendo", page: { js: { okeWidgetApi: true } } },
		{
			name: "Stamped",
			page: { resources: ["https://cdn1.stamped.io/files/widget.min.js"] },
		},
		{
			name: "Junip",
			page: { resources: ["https://scripts.juniphq.com/v1/junip_shopify.js"] },
		},
		{
			name: "Judge.me",
			page: {
				resources: [
					"https://cdn.shopify.com/extensions/01a21bc6-a839-72ff-b3cd-38fc3404ef42/judgeme-882/assets/loader.js",
				],
			},
		},
		{ name: "Judge.me", page: { js: { jdgmSettings: true } } },
	]);
});

test("the review counts a Shopify theme keeps are not the review apps", () => {
	const found = names(
		detect(
			page({
				js: {
					MetafieldLooxRating: true,
					okendoProductReviewCount: true,
					MetafieldYotpoRating: true,
				},
			}),
			technologies,
		),
	);
	for (const name of ["Loox", "Okendo", "Yotpo"]) {
		assert.ok(!found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("Foursixty from its gallery script, Klaviyo Reviews from its app's flag", () => {
	finds([
		{
			name: "Foursixty",
			page: {
				resources: ["https://foursixty.com/media/scripts/fs.embed.v2.5.js"],
			},
		},
		{
			name: "Klaviyo Reviews",
			page: {
				html: "<script> window.klaviyoReviewsProductDesignMode = false </script>",
			},
		},
	]);
	// Klaviyo's sign-up forms alone are not its reviews
	const found = names(
		detect(
			page({
				resources: [
					"https://static.klaviyo.com/onsite/js/XqQ9Vp/klaviyo.js?company_id=XqQ9Vp",
				],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Klaviyo"));
	assert.ok(!found.includes("Klaviyo Reviews"));
});

test("REVIEWS.io, from its widgets, its reviews and its Shopify app", () => {
	finds([
		{
			name: "REVIEWS.io",
			page: {
				resources: ["https://widget.reviews.io/rating-snippet/dist.css"],
			},
		},
		{
			name: "REVIEWS.io",
			page: {
				resources: ["https://api.reviews.io/reviews?store=www.example.com"],
			},
		},
		{ name: "REVIEWS.io", page: { js: { reviewsIoStore: true } } },
	]);
});

test("Ali Reviews, whose host ends the same, is not REVIEWS.io", () => {
	const found = names(
		detect(
			page({
				resources: ["https://imgs.alireviews.io/images/resize?url=a.jpg"],
				js: {},
			}),
			technologies,
		),
	);
	for (const name of ["REVIEWS.io"]) assert.ok(!found.includes(name), name);
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "Flowbox",
			page: { resources: ["https://connect.getflowbox.com/flowbox.js"] },
		},
		{
			name: "Trustindex",
			page: { resources: ["https://cdn.trustindex.io/loader.js"] },
		},
		{
			name: "Trusted Shops",
			page: {
				resources: [
					"https://widgets.trustedshops.com/js/X00ABD3959729C422C7594B45C824D4BD.js",
				],
			},
		},
		{
			name: "Trustmary",
			page: { resources: ["https://embed.trustmary.com/embed.js"] },
		},
		{
			name: "Skeepers",
			page: {
				resources: [
					"https://widgets.rr.skeepers.io/carousel/b6985e9a-82c9-0ce4-550b-f4540fb00abf/7c3965c1-53ba-4bbf-8c8c-97a93b36439e.js",
				],
			},
		},
		{
			name: "Curalate",
			page: {
				resources: [
					"https://edge.curalate.com/sites/hillspet-qr61qm/site/latest/site.min.js",
				],
			},
		},
		{
			name: "BBB Seal",
			page: {
				resources: ["https://seal-northeastflorida.bbb.org/inc/legacy.js"],
			},
		},
		{
			name: "DigiCert Seal",
			page: {
				resources: ["https://seal.digicert.com/seals/cascade/seal.min.js"],
			},
		},
		{
			name: "GlobalSign Seal",
			page: {
				resources: [
					"https://seal.atlas.globalsign.com/gss/one/seal?image=seal_100-50_ja_t.png",
				],
			},
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "Flowbox",
			page: {
				resources: ["https://example.com/connect.getflowbox.com/flowbox.js"],
			},
		},
		{
			name: "Flowbox",
			page: { resources: ["https://getflowbox.com/assets/app.js"] },
		},
		{
			name: "Trustindex",
			page: { resources: ["https://example.com/cdn.trustindex.io/loader.js"] },
		},
		{
			name: "Trustindex",
			page: { resources: ["https://www.trustindex.io/assets/app.js"] },
		},
		{
			name: "Trusted Shops",
			page: {
				resources: [
					"https://example.com/widgets.trustedshops.com/js/X00ABD3959729C422C7594B45C824D4BD.js",
				],
			},
		},
		{
			name: "Trusted Shops",
			page: { resources: ["https://www.trustedshops.com/assets/app.js"] },
		},
		{
			name: "Trustmary",
			page: { resources: ["https://example.com/embed.trustmary.com/embed.js"] },
		},
		{
			name: "Trustmary",
			page: { resources: ["https://trustmary.com/assets/app.js"] },
		},
		{
			name: "Skeepers",
			page: {
				resources: [
					"https://example.com/widgets.rr.skeepers.io/carousel/b6985e9a-82c9-0ce4-550b-f4540fb00abf/7c3965c1-53ba-4bbf-8c8c-97a93b36439e.js",
				],
			},
		},
		{
			name: "Skeepers",
			page: { resources: ["https://skeepers.io/assets/app.js"] },
		},
		{
			name: "Curalate",
			page: {
				resources: [
					"https://example.com/edge.curalate.com/sites/hillspet-qr61qm/site/latest/site.min.js",
				],
			},
		},
		{
			name: "Curalate",
			page: { resources: ["https://www.bazaarvoice.com/assets/app.js"] },
		},
		{
			name: "BBB Seal",
			page: {
				resources: [
					"https://example.com/seal-northeastflorida.bbb.org/inc/legacy.js",
				],
			},
		},
		{
			name: "BBB Seal",
			page: { resources: ["https://www.bbb.org/assets/app.js"] },
		},
		{
			name: "DigiCert Seal",
			page: {
				resources: [
					"https://example.com/seal.digicert.com/seals/cascade/seal.min.js",
				],
			},
		},
		{
			name: "DigiCert Seal",
			page: { resources: ["https://www.digicert.com/assets/app.js"] },
		},
		{
			name: "GlobalSign Seal",
			page: {
				resources: [
					"https://example.com/seal.atlas.globalsign.com/gss/one/seal",
				],
			},
		},
		{
			name: "GlobalSign Seal",
			page: { resources: ["https://www.globalsign.com/assets/app.js"] },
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

test("TrustedSite, from its badge", () => {
	finds([
		{ name: "TrustedSite", page: { js: { "TrustedSite.config": true } } },
		{
			name: "TrustedSite",
			page: { resources: ["https://cdn.ywxi.net/meter/wufoo.com/202.svg"] },
		},
		{
			name: "TrustedSite",
			page: { resources: ["https://cdn.trustedsite.com/js/1.js"] },
		},
	]);
	// a file from the maker's own site, or another use of its name
	for (const { name, page: overrides } of [
		{
			name: "TrustedSite",
			page: { resources: ["https://www.trustedsite.com/logo.svg"] },
		},
	]) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(!found.includes(name), name);
	}
});
