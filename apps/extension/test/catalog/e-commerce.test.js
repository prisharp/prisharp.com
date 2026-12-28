import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("shops, from their files and the globals their storefronts set", () => {
	finds([
		{
			name: "BigCommerce",
			page: {
				resources: [
					"https://cdn11.bigcommerce.com/s-n0i50vy/stencil/75ebf0c0-9a35-013f-bc60-7e607fb77676/e/369fc3d0-61ff-0137-5424-0242ac110007/dist/theme-bundle.head_async.js",
				],
			},
		},
		{ name: "BigCommerce", page: { js: { BCData: true } } },
		{
			name: "Magento",
			page: {
				resources: [
					"https://www.liqui-moly.com/static/version1795705500/frontend/limo/base/default/css/dist/styles.min.css",
				],
			},
		},
		{
			name: "Magento",
			page: {
				resources: [
					"https://shop.example/static/frontend/Magento/luma/en_US/Magento_Theme/favicon.ico",
				],
			},
		},
		{ name: "PrestaShop", page: { js: { "prestashop.urls": true } } },
		{
			name: "PrestaShop",
			page: {
				resources: [
					"https://www.lesraffineurs.com/themes/lesraffineurs/assets/cache/theme-d002e6d-97O3SP7QM11649.css",
				],
			},
		},
		{
			name: "Shopware",
			page: {
				resources: [
					"https://www.fleurop.de/bundles/storefront/storefront/shopware/shopware.js?1795706806",
				],
			},
		},
		{
			name: "Shopware",
			page: { js: { salesChannelId: "0189", PluginManager: true } },
		},
		{ name: "Ecwid", page: { js: { "Ecwid.getOwnerId": true } } },
		{
			name: "Ecwid",
			page: {
				resources: [
					"https://app.ecwid.com/script.js?1003&data_platform=startersite_v2",
				],
			},
		},
		{
			name: "Salesforce Commerce Cloud",
			page: {
				resources: [
					"https://www.sharkninja.com/on/demandware.static/Sites-US-SharkNinja-Site/-/en_US/v1795961332842/js/abTastyConsent.js",
				],
			},
		},
	]);
});

test("one of Shopware's globals alone is not Shopware", () => {
	const found = names(
		detect(page({ js: { PluginManager: true } }), technologies),
	);
	assert.ok(!found.includes("Shopware"));
});

test("shop add-ons, from the scripts their apps load", () => {
	finds([
		{
			name: "Northbeam",
			page: { resources: ["https://j.northbeam.io/ota-sp/39e8261d.js"] },
		},
		{
			name: "Intelligems",
			page: {
				resources: ["https://cdn.intelligems.io/esm/78fa3740a8dc/bundle.js"],
			},
		},
		{
			name: "Visually",
			page: {
				resources: ["https://assets.visually.io/v/visually-a.js?cb=0.15.32"],
			},
		},
		{
			name: "Elevar",
			version: "3.40.0",
			page: {
				resources: [
					"https://shopify-gtm-suite.getelevar.com/getelevar/3.40.0/dl-web-pixel.js",
				],
			},
		},
		{ name: "Elevar", page: { js: { ElevarDataLayer: true } } },
		{
			name: "ShopMy",
			page: {
				resources: [
					"https://static.shopmy.us/Affiliates/sms_aff_clicktrack.js?domain=example.com",
				],
			},
		},
		{
			name: "Tolstoy",
			page: { resources: ["https://widget.gotolstoy.com/we/widget.js"] },
		},
		{
			name: "Rebuy",
			page: {
				resources: [
					"https://cdn.rebuyengine.com/onsite/js/rebuy.js?shop=example.myshopify.com",
				],
			},
		},
		{
			name: "Nosto",
			page: {
				resources: [
					"https://connect.nosto.com/script/shopify/market/nosto.js?merchant=shopify-1",
				],
			},
		},
		{
			name: "Wisepops",
			page: { resources: ["https://wisepops.net/h/TuASF3A4xC/loader.js?v=3"] },
		},
		{ name: "Wisepops", page: { js: { WisePopsObject: true } } },
		{
			name: "OptiMonk",
			page: {
				resources: ["https://onsite.optimonk.com/script.js?account=216523"],
			},
		},
		{ name: "OptiMonk", page: { js: { OptiMonkRegistry: true } } },
		{
			name: "Postscript",
			page: { resources: ["https://sdk.postscript.io/sdk.bundle.js?shopId=1"] },
		},
	]);
});

test("Shopify from a headless store's Storefront API", () => {
	const found = names(
		detect(
			page({
				resources: ["https://store.myshopify.com/api/2026-10/graphql.json"],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Shopify"), found.join(", "));
});

test("Yotpo Loyalty from its loader, apart from Yotpo's reviews", () => {
	finds([
		{
			name: "Yotpo Loyalty",
			page: {
				resources: [
					"https://cdn-loyalty.yotpo.com/loader/k9U3ir6NipYghgdtZL7sTQ.js?shop=kylie-jenner.myshopify.com",
				],
			},
		},
	]);
	const found = names(
		detect(
			page({
				resources: ["https://cdn-widgetsrepository.yotpo.com/v1/loader/abc"],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Yotpo"));
	assert.ok(!found.includes("Yotpo Loyalty"));
});

test("Sylius, Spree and Commerce Layer, from what each shop puts on the page", () => {
	finds([
		// bongenie.ch, on Sylius 2
		{
			name: "Sylius",
			page: { dom: { '[data-live-name-value^="sylius_shop:"]|': true } },
		},
		// fcnantes.com, on Sylius 1
		{ name: "Sylius", page: { dom: { "#sylius-cart-button|": true } } },
		// masoncycles.cc and huckberry.com
		{
			name: "Spree",
			page: {
				resources: [
					"https://masoncycles.cc/system/spree/taxons/menu_images/000/000/034/large/DropdownImages_Aspect_Robin.jpg?1731944494",
				],
			},
		},
		{
			name: "Spree",
			page: {
				resources: [
					"https://huckberry.imgix.net/spree/products/826202/original/1000259.jpg",
				],
			},
		},
		// rapha.cc
		{
			name: "Commerce Layer",
			page: { resources: ["https://auth.commercelayer.io/oauth/token"] },
		},
	]);
});

test("pages that only name Sylius, Spree or Commerce Layer show none of them", () => {
	const shops = ["Sylius", "Spree", "Commerce Layer"];
	const claims = (overrides) =>
		names(detect(page(overrides), technologies)).filter((name) =>
			shops.includes(name),
		);
	assert.deepEqual(
		claims({
			html: '<p>Built on Sylius, Spree or Commerce Layer.</p><a href="https://commercelayer.io/">Commerce Layer</a>',
		}),
		[],
	);
	// a blog post about Spree, and Commerce Layer's own site and docs
	assert.deepEqual(
		claims({
			resources: [
				"https://example.com/blog/spree-commerce-review",
				"https://commercelayer.io/docs/api/",
				"https://docs.commercelayer.io/core/api-reference",
			],
		}),
		[],
	);
});

test("Loop Returns, from the link to a shop's returns portal", () => {
	finds([
		{
			name: "Loop Returns",
			page: { dom: { "a[href*='.loopreturns.com/']|": true } },
		},
	]);
});

test("Loop Returns is not found from its own site", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://www.loopreturns.com/wp-content/themes/loop/app.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Loop Returns"), found.join(", "));
});

test("store apps, from their files and the globals they set", () => {
	finds([
		{ name: "STOQ", page: { js: { _RestockRocketConfig: true } } },

		{ name: "Kbite", page: { js: { cartbiteMainJsUrl: true } } },
		{
			name: "InStockNotify",
			page: {
				resources: [
					"https://instocknotify-dzaqfaaeb4bpezf5.z01.azurefd.net/stencil/4b13cce033b64d8d90289732bd0790cf.min.js",
				],
			},
		},
		{ name: "InStockNotify", page: { js: { InStockNotifyApp: true } } },
		{
			name: "Redo",
			page: {
				resources: [
					"https://shopify-extension.getredo.com/main.js?widget_id=a826ylnvze5aoaa",
				],
			},
		},
		{
			name: "Redo",
			page: {
				resources: ["https://shopify-cdn.getredo.com/widgets/autocheck/"],
			},
		},
		{
			name: "Smile.io",
			page: {
				resources: [
					"https://js.smile.io/v1/smile-shopify.js?shop=example.myshopify.com",
				],
			},
		},
		{
			name: "Smile.io",
			page: {
				resources: ["https://js.smile.io/v1/smile-bigcommerce-DlUOAYHf.js"],
			},
		},

		{
			name: "Whatmore",
			page: { resources: ["https://data.whatmore.ai/event_metrics/bulk"] },
		},
		{ name: "Whatmore", page: { js: { whatmorePdpCarouselEvents: true } } },
	]);
});

test("store apps are not found from another app's files, or a page that shows their logos", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://cdn.shopify.com/extensions/01a28388-b515-7d06-a7f1-cb2d507c2942/restock-alerts-12/assets/restock.js",
					"https://cdn.shopify.com/extensions/01a28388-b515-7d06-a7f1-cb2d507c2942/cartly-90/assets/embed.js",
					"https://shop-files.azurefd.net/stencil/app.min.js",
					"https://www.getredo.com/logo.svg",
					"https://smile.io/integrations/wordmarks/shopify.svg",
					"https://www.whatmore.ai/logo.svg",
				],
				js: {},
			}),
			technologies,
		),
	);
	for (const name of [
		"STOQ",
		"Kbite",
		"InStockNotify",
		"Redo",
		"Smile.io",
		"Whatmore",
	])
		assert.ok(!found.includes(name), name);
});
