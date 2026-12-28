import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("WordPress plugins, from their folders and what they write", () => {
	finds([
		{
			name: "Elementor",
			version: "4.4.1",
			page: {
				resources: [
					"https://elementor.com/wp-content/plugins/elementor/assets/css/frontend.min.css?ver=4.4.1",
				],
			},
		},
		{ name: "Elementor", page: { dom: { "[data-elementor-type]|": true } } },
		{ name: "Elementor", page: { js: { elementorFrontend: true } } },
		{
			name: "Yoast SEO",
			version: "28.8",
			page: {
				html: "<head><!-- This site is optimized with the Yoast SEO plugin v28.8 - https://yoast.com/product/yoast-seo-wordpress/ --></head>",
			},
		},
		{
			name: "Yoast SEO",
			page: { dom: { "script.yoast-schema-graph|": true } },
		},
		{
			name: "Rank Math",
			page: {
				html: "<head><!-- Search Engine Optimization by Rank Math PRO - https://rankmath.com/ --></head>",
			},
		},
		{
			name: "Rank Math",
			page: {
				dom: { "script.rank-math-schema, script.rank-math-schema-pro|": true },
			},
		},
		{
			name: "All in One SEO",
			version: "5.0.5",
			page: {
				meta: { generator: "All in One SEO Pro (AIOSEO) 5.0.5" },
			},
		},
		{
			name: "All in One SEO",
			version: "5.0.5",
			page: {
				html: "<head><!-- All in One SEO Pro 5.0.5 - aioseo.com --></head>",
			},
		},
		{
			name: "Contact Form 7",
			version: "6.2.6",
			page: {
				resources: [
					"https://contactform7.com/wp-content/plugins/contact-form-7/includes/css/styles.css?ver=6.2.6",
				],
			},
		},
		{
			name: "WP Rocket",
			page: {
				resources: [
					"https://rankmath.com/wp-content/plugins/wp-rocket/assets/js/lazyload/17.8.3/lazyload.min.js",
				],
			},
		},
		{
			name: "WP Rocket",
			page: {
				dom: {
					"script[type='rocketlazyloadscript'], [data-rocket-src], [data-rocket-defer]|": true,
				},
			},
		},
		{
			name: "WP Rocket",
			version: "3.24.2",
			page: { meta: { generator: "WP Rocket 3.24.2" } },
		},
		{
			name: "Jetpack",
			page: {
				resources: [
					"https://contactform7.com/wp-content/plugins/jetpack/_inc/genericons/genericons/genericons.css?ver=3.1",
				],
			},
		},
		{
			name: "WPML",
			version: "5.2.0",
			page: { meta: { generator: "WPML ver:5.2.0 stt:1,4,3,27,28,2;" } },
		},
		{
			name: "Divi",
			version: "4.27.9",
			page: { meta: { generator: "Divi v.4.27.9" } },
		},
		{
			name: "Divi",
			page: {
				resources: [
					"https://www.elegantthemes.com/layouts/wp-content/themes/Divi/includes/builder/frontend-builder/build/bundle.modals.bff6e3e4.css?ver=4.20.2",
				],
			},
		},
		{
			name: "Slider Revolution",
			page: {
				resources: [
					"https://www.sliderrevolution.com/wp-content/cache/min/1/wp-content/plugins/revslider/core/public/js/sr7.js?ver=1795869628",
				],
			},
		},
	]);
});

test("a WordPress plugin implies WordPress", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://example.com/wp-content/plugins/contact-form-7/includes/css/styles.css?ver=6.2.6",
				],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("WordPress"), found.join(", "));
});

test("Jetpack Boost's folder is not Jetpack", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://example.com/wp-content/plugins/jetpack-boost/app/assets/dist/inline-critical-css.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Jetpack"));
});

test("5 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Smash Balloon",
			page: {
				resources: [
					"https://www.grab.com/sg/wp-content/plugins/instagram-feed/css/sbi-styles.min.css?ver=6.2.2",
				],
			},
		},
		{
			name: "Sassy Social Share",
			page: {
				resources: [
					"https://www.ledger.com/wp-content/plugins/sassy-social-share/public/css/sassy-social-share-public.css?ver=3.3.79",
				],
			},
		},
		{
			name: "ElasticPress",
			page: {
				resources: [
					"https://www.akc.org/wp-content/plugins/elasticpress/dist/css/general-styles.css?ver=66295efe92a630617c00",
				],
			},
		},
		{
			name: "SearchWP",
			page: {
				resources: [
					"https://www.yourhosting.nl/wp-content/plugins/searchwp-live-ajax-search/assets/styles/style.min.css",
				],
			},
		},
		{
			name: "Ivory Search",
			page: {
				resources: [
					"https://desikamababa.com/wp-content/plugins/add-search-to-menu/public/css/ivory-search.min.css?ver=5.5.20",
				],
			},
		},
	]);
});

test("Gravity Forms, from its files and its own add-ons", () => {
	finds([
		{
			name: "Gravity Forms",
			version: "3.2.3.1",
			page: {
				resources: [
					"https://firmable.ai/wp-content/plugins/gravityforms/js/gravityforms.min.js?ver=3.2.3.1",
				],
			},
		},
		{
			name: "Gravity Forms",
			page: {
				resources: [
					"https://sportradar.com/wp-content/plugins/gravityformsrecaptcha/js/frontend.min.js",
				],
			},
		},
	]);
});

test("WPBakery, from its files, its body classes and its generator tag", () => {
	finds([
		{
			name: "WPBakery",
			version: "9.2",
			page: {
				html: '<html><body class="home wpb-js-composer js-comp-ver-9.2 vc_responsive">',
			},
		},
		{ name: "WPBakery", page: { dom: { "body.wpb-js-composer|": true } } },
		{
			name: "WPBakery",
			page: {
				resources: [
					"https://s.24.hu/app/plugins/js_composer/assets/js/dist/js_composer_front.min.js?ver=8.3.1",
				],
			},
		},
		{
			name: "WPBakery",
			page: {
				meta: {
					generator:
						"Powered by WPBakery Page Builder - drag and drop page builder for WordPress.",
				},
			},
		},
		{
			name: "WPBakery",
			page: {
				meta: {
					generator:
						"Powered by Visual Composer - drag and drop page builder for WordPress.",
				},
			},
		},
	]);
});

test("look-alikes of Gravity Forms and WPBakery are not them", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	// a form that borrows the class name, as on icims.com
	assert.deepEqual(
		found({ html: '<div class="blog_form_wrapper gform_wrapper">' }),
		[],
	);
	// another plugin whose folder starts with the same word
	assert.deepEqual(
		found({
			resources: [
				"https://example.com/wp-content/plugins/gravityforms-organic-vs-direct/js/main.js",
			],
		}),
		["WordPress"],
	);
	// the product that took Visual Composer's name, as on captioncall.com
	assert.deepEqual(
		found({
			meta: {
				generator:
					"Powered by Visual Composer Website Builder - fast and easy-to-use drag and drop visual editor for WordPress.",
			},
		}),
		[],
	);
	// its version class quoted in a page's text, not on the body
	assert.deepEqual(
		found({ html: "<body><code>body.js-comp-ver-9.2</code></body>" }),
		[],
	);
	// a file's hash is not a version
	assert.deepEqual(
		found({
			resources: [
				"https://example.com/wp-content/plugins/gravityforms/js/gravityforms.min.js?ver=4ad474e3e347",
			],
		}),
		["WordPress", "Gravity Forms"],
	);
});

test("the WordPress plugins of Phase 29, from their folders and what they write", () => {
	finds([
		{
			name: "Elementor Pro",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/elementor-pro/assets/css/widget-nav-menu.min.css",
				],
			},
		},
		{ name: "Elementor Pro", page: { js: { elementorProFrontend: true } } },
		{
			name: "Site Kit by Google",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/google-site-kit/dist/assets/js/googlesitekit-events-provider-contact-form-7-3ac287af84a753cfbaa5.js",
				],
			},
		},
		{
			name: "Site Kit by Google",
			page: { meta: { generator: "Site Kit by Google 1.193.0" } },
			version: "1.193.0",
		},
		{
			name: "Autoptimize",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/autoptimize/classes/external/js/lazysizes.min.js",
				],
			},
		},
		{
			name: "Autoptimize",
			page: {
				resources: [
					"https://example.com/wp-content/cache/autoptimize/js/autoptimize_896b828c5ecd184224d3f1331556a136.js",
				],
			},
		},
		{
			name: "Max Mega Menu",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/megamenu/js/maxmegamenu.min.js",
				],
			},
		},
		{
			name: "Max Mega Menu",
			page: {
				resources: [
					"https://example.com/wp-content/uploads/maxmegamenu/style.css",
				],
			},
		},
		{
			name: "The Events Calendar",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/the-events-calendar/common/build/js/user-agent.js",
				],
			},
		},
		{
			name: "The Events Calendar",
			page: { headers: { "x-tec-api-version": "v1" } },
		},
		{
			name: "Popup Maker",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/popup-maker/dist/packages/block-library-style.css",
				],
			},
		},
		{
			name: "Popup Maker",
			page: {
				resources: [
					"https://example.com/wp-content/uploads/pum/pum-site-styles.css",
				],
			},
		},
		{
			name: "LiteSpeed Cache",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/litespeed-cache/assets/js/webfontloader.min.js",
				],
			},
		},
		{
			name: "TablePress",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/tablepress/css/build/default.css",
				],
			},
		},
		{
			name: "GTM4WP",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/duracelltomi-google-tag-manager/build/gtm4wp-form-move-tracker.js",
				],
			},
		},
		{ name: "GTM4WP", page: { js: { gtm4wp_datalayer_name: true } } },
		{
			name: "Advanced Ads",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/advanced-ads/assets/dist/advanced.js",
				],
			},
		},
		{
			name: "W3 Total Cache",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/w3-total-cache/pub/js/lazyload.min.js",
				],
			},
		},
		{
			name: "W3 Total Cache",
			page: {
				resources: ["https://example.com/wp-content/cache/minify/3/2b57e.js"],
			},
		},
		{
			name: "Kadence Blocks",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/kadence-blocks/dist/style-blocks-rowlayout.css",
				],
			},
		},
		{
			name: "MonsterInsights",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/google-analytics-for-wordpress/assets/js/frontend-gtag.min.js",
				],
			},
		},
		{
			name: "GP Premium",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/gp-premium/blog/functions/css/style-min.css",
				],
			},
		},
		{
			name: "Search & Filter",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/search-filter-pro/public/assets/css/search-filter.min.css",
				],
			},
		},
		{
			name: "TranslatePress",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/translatepress-multilingual/assets/images/flags/en_US.png",
				],
			},
		},
		{
			name: "WP Armour",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/honeypot/includes/js/wpa.js",
				],
			},
		},
		{
			name: "Menu Image",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/menu-image/includes/css/menu-image.css",
				],
			},
		},
		{
			name: "Google for WooCommerce",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/google-listings-and-ads/js/build/gtag-events.js",
				],
			},
		},
		{
			name: "Page Links To",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/page-links-to/dist/new-tab.js",
				],
			},
		},
		{
			name: "Essential Addons for Elementor",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/essential-addons-for-elementor-lite/assets/front-end/js/view/general.min.js",
				],
			},
		},
		{
			name: "Essential Addons for Elementor",
			page: {
				resources: [
					"https://example.com/wp-content/uploads/essential-addons-elementor/eael-22800.css",
				],
			},
		},
		{
			name: "Safe SVG",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/safe-svg/dist/safe-svg-block-frontend.js",
				],
			},
		},
		{
			name: "WP Fastest Cache",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-fastest-cache-premium/pro/images/blank.gif",
				],
			},
		},
		{
			name: "WP Fastest Cache",
			page: {
				resources: [
					"https://example.com/wp-content/cache/wpfc-minified/qigg9mbf/c1jh0.css",
				],
			},
		},
		{
			name: "ElementsKit",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/elementskit-lite/widgets/init/assets/css/common.css",
				],
			},
		},
		{
			name: "Download Monitor",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/download-monitor/assets/css/frontend-tailwind.min.css",
				],
			},
		},
		{
			name: "WP Popular Posts",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wordpress-popular-posts/assets/js/wpp.min.js",
				],
			},
		},
		{
			name: "Akismet",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/akismet/_inc/akismet-frontend.js",
				],
			},
		},
		{
			name: "MetaSlider",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/ml-slider/admin/assets/dist/css/editor-block.css",
				],
			},
		},
		{
			name: "Ultimate Addons for Elementor",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/header-footer-elementor/inc/widgets-css/frontend.css",
				],
			},
		},
		{
			name: "Responsive Lightbox",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/responsive-lightbox/assets/swipebox/swipebox.min.css",
				],
			},
		},
		{
			name: "Royal Addons for Elementor",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/royal-elementor-addons/assets/css/lib/animations/text-animations.min.css",
				],
			},
		},
		{
			name: "Page Builder by SiteOrigin",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/siteorigin-panels/css/front-flex.min.css",
				],
			},
		},
		{
			name: "tagDiv Composer",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/td-composer/td-multi-purpose/style.css",
				],
			},
		},
		{
			name: "WPFront Scroll Top",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wpfront-scroll-top/includes/assets/wpfront-scroll-top.min.js",
				],
			},
		},
		{
			name: "Page scroll to id",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/page-scroll-to-id/js/page-scroll-to-id.min.js",
				],
			},
		},
		{
			name: "Avada Builder",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/fusion-builder/assets/css/media/button-md.min.css",
				],
			},
		},
		{
			name: "GN Publisher",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/gn-publisher/assets/css/gn-frontend-gnfollow.min.css",
				],
			},
		},
		{
			name: "Image Watermark",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/image-watermark/js/no-right-click.js",
				],
			},
		},
		{
			name: "Microsoft Advertising UET plugin",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/microsoft-advertising-universal-event-tracking-uet/js/uet-tag.js",
				],
			},
		},
		{
			name: "Oxygen",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/oxygen/component-framework/oxygen.css",
				],
			},
		},
		{
			name: "QuadMenu",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/quadmenu/assets/frontend/pscrollbar/perfect-scrollbar.min.css",
				],
			},
		},
		{
			name: "WP Responsive Recent Post Slider",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-responsive-recent-post-slider/assets/css/slick.css",
				],
			},
		},
		{
			name: "WP Show Posts",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-show-posts/css/wp-show-posts-min.css",
				],
			},
		},
		{
			name: "Post Views Counter",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/post-views-counter/css/frontend.css",
				],
			},
		},
		{
			name: "WP-PageNavi",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-pagenavi/pagenavi-css.css",
				],
			},
		},
		{
			name: "Perfmatters",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/perfmatters/js/lazyload.min.js",
				],
			},
		},
		{
			name: "Perfmatters",
			page: {
				resources: [
					"https://example.com/wp-content/cache/perfmatters/www.bfvideo.site/fonts/1a76fef4fe74.google-fonts.min.css",
				],
			},
		},
		{
			name: "Breeze",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/breeze/assets/js/js-front-end/breeze-prefetch-links.min.js",
				],
			},
		},
		{
			name: "SiteGround Speed Optimizer",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/sg-cachepress/assets/js/lazysizes.min.js",
				],
			},
		},
		{
			name: "SiteGround Speed Optimizer",
			page: {
				resources: [
					"https://example.com/wp-content/uploads/siteground-optimizer-assets/siteground-optimizer-combined-js-72e4a3db422ef0710cfbb40d1ada981f.js",
				],
			},
		},
		{
			name: "Formidable Forms",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/formidable/css/formidableforms.css",
				],
			},
		},
		{
			name: "FlyingPress",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/flying-press/assets/vitals.min.js",
				],
			},
		},
		{
			name: "FlyingPress",
			page: {
				resources: [
					"https://example.com/wp-content/cache/flying-press/643120884808.jquery.min.js",
				],
			},
		},
		{
			name: "FlyingPress",
			page: { headers: { "x-flying-press-cache": "HIT" } },
		},
		{
			name: "WP-Optimize",
			page: {
				resources: [
					"https://example.com/wp-content/cache/wpo-minify/1796804802/assets/wpo-minify-header-87f14aac.min.css",
				],
			},
		},
		{
			name: "CleanTalk",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/cleantalk-spam-protect/css/cleantalk-public.min.css",
				],
			},
		},
		{
			name: "Stop User Enumeration",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/stop-user-enumeration/frontend/js/frontend.js",
				],
			},
		},
		{
			name: "WPForms",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wpforms-lite/assets/js/integrations/elementor/frontend.min.js",
				],
			},
		},
		{ name: "WPForms", page: { dom: { "form.wpforms-form|": true } } },
		{
			name: "Wordfence",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wordfence/modules/login-security/css/login.1796832765.css",
				],
			},
		},
		{
			name: "Asset CleanUp",
			page: {
				resources: [
					"https://example.com/wp-content/cache/asset-cleanup/one/css/item/een-crm__zoho__css__een-crm-zoho-css-vb5fedbd541e8ddf7021ed23111fc73b706c6a9f0.css",
				],
			},
		},
	]);
});

test("a folder whose name only starts like a plugin's is not that plugin", () => {
	const folders = [
		"elementor-pro",
		"google-site-kit",
		"autoptimize",
		"megamenu",
		"the-events-calendar",
		"popup-maker",
		"litespeed-cache",
		"tablepress",
		"duracelltomi-google-tag-manager",
		"advanced-ads",
		"w3-total-cache",
		"kadence-blocks",
		"google-analytics-for-wordpress",
		"gp-premium",
		"search-filter",
		"translatepress-multilingual",
		"honeypot",
		"menu-image",
		"google-listings-and-ads",
		"page-links-to",
		"essential-addons-for-elementor-lite",
		"safe-svg",
		"wp-fastest-cache",
		"elementskit",
		"download-monitor",
		"wordpress-popular-posts",
		"akismet",
		"ml-slider",
		"header-footer-elementor",
		"responsive-lightbox",
		"royal-elementor-addons",
		"siteorigin-panels",
		"td-composer",
		"wpfront-scroll-top",
		"page-scroll-to-id",
		"fusion-builder",
		"gn-publisher",
		"image-watermark",
		"microsoft-advertising-universal-event-tracking-uet",
		"oxygen",
		"quadmenu",
		"wp-responsive-recent-post-slider",
		"wp-show-posts",
		"post-views-counter",
		"wp-pagenavi",
		"perfmatters",
		"breeze",
		"sg-cachepress",
		"formidable",
		"flying-press",
		"wp-optimize",
		"cleantalk-spam-protect",
		"stop-user-enumeration",
		"wpforms",
		"wordfence",
		"wp-asset-clean-up",
	];
	for (const folder of folders) {
		const found = names(
			detect(
				page({
					resources: [
						`https://example.com/wp-content/plugins/${folder}-by-someone/js/main.js`,
						`https://wordpress.org/plugins/${folder}/`,
					],
				}),
				technologies,
			),
		);
		assert.deepEqual(found, ["WordPress"], folder);
	}
});

test("a LiteSpeed server's own header is not LiteSpeed Cache", () => {
	const found = names(
		detect(page({ headers: { "x-litespeed-cache": "hit" } }), technologies),
	);
	assert.ok(!found.includes("LiteSpeed Cache"), found.join(", "));
});

test("LearnDash, from its own files and not those of an add-on for it", () => {
	const claims = (address) =>
		names(
			detect(
				page({ resources: [`https://example.com${address}`] }),
				technologies,
			),
		);
	assert.deepEqual(
		claims(
			"/wp-content/plugins/sfwd-lms/themes/ld30/assets/css/learndash.min.css",
		).sort(),
		["LearnDash", "WordPress"],
	);
	assert.deepEqual(
		claims(
			"/wp-content/plugins/uncanny-learndash-toolkit/src/assets/frontend/dist/bundle.min.css",
		),
		["WordPress"],
	);
});
