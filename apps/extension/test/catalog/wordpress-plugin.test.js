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
		["WordPress", "Visual Composer Website Builder"],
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

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "Ajax Search Lite",
			page: {
				resources: [
					"https://naijared.com/wp-content/plugins/ajax-search-lite/css/style.basic.css?ver=4.14.9",
				],
			},
		},
		{
			name: "Easy Digital Downloads",
			page: { meta: { generator: "Easy Digital Downloads v3.7.3" } },
		},
		{
			name: "Easy Digital Downloads",
			page: {
				resources: [
					"https://www.famethemes.com/wp-content/plugins/easy-digital-downloads-pro/includes/blocks/assets/css/edd-blocks.css?ver=3.7.2",
				],
			},
		},
		{
			name: "LayerSlider",
			page: {
				meta: {
					generator:
						"Powered by LayerSlider 8.4.1 - Build Heros, Sliders, and Popups. Create Animations and Beautiful, Rich Web Content as Easy as Never Before on WordPress.",
				},
			},
		},
		{
			name: "LayerSlider",
			page: {
				resources: [
					"https://admatic.de/wp-content/plugins/LayerSlider/assets/static/layerslider/css/layerslider.css?ver=8.4.1",
				],
			},
		},
		{
			name: "Visual Composer Website Builder",
			page: {
				meta: {
					generator:
						"Powered by Visual Composer Website Builder - fast and easy-to-use drag and drop visual editor for WordPress.",
				},
			},
		},
		{
			name: "Visual Composer Website Builder",
			page: {
				resources: [
					"https://sorenson.com/wp-content/plugins/visualcomposer/public/dist/front.bundle.css?ver=45.16.6",
				],
			},
		},
		{ name: "Redux Framework", page: { meta: { generator: "Redux 4.5.19" } } },
		{
			name: "AddToAny Share Buttons",
			page: {
				resources: [
					"https://www.cpanel.net/wp-content/plugins/add-to-any/addtoany.min.css",
				],
			},
		},
		{
			name: "EWWW Image Optimizer",
			page: {
				resources: [
					"https://funplus.com/wp-content/plugins/ewww-image-optimizer/includes/lazysizes.min.js",
				],
			},
		},
		{
			name: "Smush",
			page: {
				resources: [
					"https://arcticwolf.com/wp-content/plugins/wp-smush-pro/app/assets/js/smush-lazy-load.min.js",
				],
			},
		},
		{
			name: "SVG Support",
			page: {
				resources: [
					"https://css.adt-static.com/wp-content/cache/min/1/wp-content/plugins/svg-support/css/svgs-attachment.css",
				],
			},
		},
		{
			name: "a3 Lazy Load",
			page: {
				resources: [
					"https://www.solitairegrandharvest.com/wp-content/plugins/a3-lazy-load/assets/css/jquery.lazyloadxt.fadein.css",
				],
			},
		},
		{
			name: "Beaver Builder",
			page: {
				resources: [
					"https://cdn-ildoljb.nitrocdn.com/vSKigOOHrZqFiVPRhEqAJeXKpatdBZnF/assets/static/optimized/rev-998016b/www.signifyd.com/wp-content/plugins/bb-plugin/js",
				],
			},
		},
		{ name: "Beaver Builder", page: { js: { FLBuilderLayoutConfig: true } } },
		{
			name: "Carousel Slider Block for Gutenberg",
			page: {
				resources: [
					"https://complianz.io/wp-content/cache/min/1/wp-content/plugins/carousel-block/build/vendor/swiper-custom.css",
				],
			},
		},
		{
			name: "WP Consent API",
			page: {
				resources: [
					"https://9to5mac.com/wp-content/plugins/wp-consent-api/assets/js/wp-consent-api.min.js",
				],
			},
		},
		{
			name: "Conditional Fields for Contact Form 7",
			page: {
				resources: [
					"https://exlibrisgroup.com/wp-content/plugins/cf7-conditional-fields/style.css",
				],
			},
		},
		{
			name: "CF7 Apps",
			page: {
				resources: [
					"https://qodeinteractive.com/wp-content/plugins/contact-form-7-honeypot/legacy-honeypot/includes/css/honeypot-frontend.css",
				],
			},
		},
		{
			name: "JetEngine",
			page: {
				resources: [
					"https://nexx360.io/wp-content/plugins/jet-engine/assets/css/frontend.css",
				],
			},
		},
		{
			name: "JetMenu",
			page: {
				resources: [
					"https://www.alchemer.com/wp-content/cache/min/1/wp-content/plugins/jet-menu/integration/themes/hello-elementor/assets/css/style.css",
				],
			},
		},
		{
			name: "JetSearch",
			page: {
				resources: [
					"https://www.alchemer.com/wp-content/plugins/jet-search/assets/lib/chosen/chosen.min.css",
				],
			},
		},
		{
			name: "JetSmartFilters",
			page: {
				resources: [
					"https://leaktube.net/wp-content/plugins/jet-smart-filters/assets/css/early.css",
				],
			},
		},
		{
			name: "JetTabs",
			page: {
				resources: [
					"https://resonaterecordings.com/wp-content/plugins/jet-tabs/assets/css/jet-tabs-frontend.css",
				],
			},
		},
		{
			name: "Menu Icons",
			page: {
				resources: [
					"https://www.riverbed.com/wp-content/plugins/menu-icons/css/extra.min.css",
				],
			},
		},
		{
			name: "Premium Addons for Elementor",
			page: {
				resources: [
					"https://www.ut.ac.id/wp-content/plugins/premium-addons-for-elementor/assets/frontend/min-css/liquid-glass.min.css",
				],
			},
		},
		{
			name: "PublishPress Taxonomies",
			page: {
				resources: [
					"https://curiowhisper.com/wp-content/plugins/simple-tags/assets/frontend/css/frontend.css",
				],
			},
		},
		{
			name: "Super Progressive Web Apps",
			page: {
				resources: [
					"https://www.freesexkahani.com/wp-content/plugins/super-progressive-web-apps/public/js/register-sw.js",
				],
			},
		},
		{
			name: "Unlimited Elements for Elementor",
			page: {
				resources: [
					"https://www.brivo.com/wp-content/plugins/unlimited-elements-for-elementor-premium/assets_libraries/owl-carousel-new/assets/owl.carousel.css",
				],
			},
		},
		{
			name: "Unlimited Elements for Elementor",
			page: {
				resources: [
					"https://www.brivo.com/wp-content/uploads/ac_assets/logo_marquee/logo-marquee.js",
				],
			},
		},
		{
			name: "Unlimited Elements for Elementor",
			page: { js: { UERemoteConnection: true } },
		},
		{
			name: "WP-Polls",
			page: {
				resources: [
					"https://mixnews.lv/wp-content/plugins/wp-polls/polls-css.css",
				],
			},
		},
		{
			name: "AffiliateWP",
			page: {
				resources: [
					"https://qodeinteractive.com/wp-content/plugins/affiliate-wp/assets/css/forms.min.css",
				],
			},
		},
		{
			name: "Astra Pro",
			page: {
				resources: [
					"https://underdogmedia.com/wp-content/plugins/astra-addon/addons/nav-menu/assets/css/minified/magamenu-frontend.min.css",
				],
			},
		},
		{
			name: "HappyAddons",
			page: {
				resources: [
					"https://arcticwolf.com/wp-content/plugins/happy-elementor-addons/assets/fonts/style.min.css",
				],
			},
		},
		{
			name: "Highlighting Code Block",
			page: {
				resources: [
					"https://cdn.searchenginejournal.com/wp-content/plugins/highlighting-code-block/build/css/hcb--light.css",
				],
			},
		},
		{
			name: "Spectra",
			page: {
				resources: [
					"https://vedos.cz/wp-content/plugins/ultimate-addons-for-gutenberg/assets/css/spectra-block-positioning.min.css",
				],
			},
		},
		{
			name: "Widget Options",
			page: {
				resources: [
					"https://www.rd.com/wp-content/plugins/widget-options/assets/css/widget-options.css",
				],
			},
		},
		{
			name: "wpDataTables",
			page: {
				resources: [
					"https://asppb.net/wp-content/plugins/wpdatatables/backend/tiers/starter/page-builders/avada/assets/js/wdt-custom-avada-js.js",
				],
			},
		},
		{
			name: "AM LottiePlayer",
			page: {
				resources: [
					"https://www.airship.com/wp-content/plugins/am-lottieplayer/scripts/dotlottie-player-light.min.js",
				],
			},
		},
		{
			name: "Animate It!",
			page: {
				resources: [
					"https://www.zimbra.com/wp-content/plugins/animate-it/assets/css/animate-animo.css",
				],
			},
		},
		{
			name: "Dynamic Visibility for Elementor",
			page: {
				resources: [
					"https://www.powerreviews.com/wp-content/plugins/dynamic-visibility-for-elementor/assets/css/dynamic-visibility.css",
				],
			},
		},
		{
			name: "Dynamic Conditions",
			page: {
				resources: [
					"https://www.bplay.bet.ar/wp-content/plugins/dynamicconditions/Public/js/dynamic-conditions-public.js",
				],
			},
		},
		{
			name: "EmbedPress",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/embedpress/assets/css/embedpress.css",
				],
			},
		},
		{
			name: "Enlighter",
			page: {
				resources: [
					"https://www.ssl.com/wp-content/plugins/enlighter/cache/enlighterjs.min.css",
				],
			},
		},
		{
			name: "Link Whisper",
			page: {
				resources: [
					"https://heavy.com/wp-content/plugins/link-whisper-premium/js/frontend.min.js",
				],
			},
		},
		{
			name: "MC4WP",
			page: {
				resources: [
					"https://www.africanleadershipmagazine.co.uk/wp-content/plugins/mailchimp-for-wp/assets/css/form-basic.css",
				],
			},
		},
		{
			name: "Nelio A/B Testing",
			page: {
				resources: [
					"https://futurism.com/wp-content/plugins/nelio-ab-testing/assets/dist/js/visitor-type.js",
				],
			},
		},
		{
			name: "Meta pixel for WordPress",
			page: {
				resources: [
					"https://www.ut.ac.id/wp-content/plugins/official-facebook-pixel/js/facebook_signal.js",
				],
			},
		},
		{
			name: "PowerPack for Elementor",
			page: {
				resources: [
					"https://www.alchemer.com/wp-content/plugins/powerpack-elements/assets/css/min/extensions.min.css",
				],
			},
		},
		{
			name: "Profile Builder",
			page: {
				resources: [
					"https://raptive.com/wp-content/plugins/profile-builder/add-ons-free/user-profile-picture/dist/blocks.style.build.css",
				],
			},
		},
		{
			name: "Salient Core",
			page: {
				resources: [
					"https://s34035.pcdn.co/wp-content/plugins/salient-core/js/third-party/touchswipe.min.js",
				],
			},
		},
		{
			name: "Simple Banner",
			page: {
				resources: [
					"https://vantage-dc.com/wp-content/plugins/simple-banner/simple-banner.css",
				],
			},
		},
		{
			name: "SiteOrigin Widgets Bundle",
			page: {
				resources: [
					"https://www.sch.gr/wp-content/plugins/so-widgets-bundle/widgets/cta/css/style.css",
				],
			},
		},
		{
			name: "UberMenu",
			page: {
				resources: [
					"https://www.adswizz.com/wp-content/plugins/ubermenu/pro/assets/css/ubermenu.min.css",
				],
			},
		},
		{
			name: "Ultimate Blocks",
			page: {
				resources: [
					"https://www.northeastern.edu/wp-content/plugins/ultimate-blocks/src/extensions/style.css",
				],
			},
		},
		{
			name: "WebToffee GDPR Cookie Consent",
			page: {
				resources: [
					"https://www.sovrn.com/wp-content/plugins/webtoffee-gdpr-cookie-consent/public/css/cookie-law-info-public.css",
				],
			},
		},
		{
			name: "WP Popups",
			page: {
				resources: [
					"https://www.alchemer.com/wp-content/cache/min/1/wp-content/plugins/wp-popups-lite/src/assets/css/wppopups-base.css",
				],
			},
		},
		{
			name: "WP Search with Algolia",
			page: {
				resources: [
					"https://www.appdome.com/wp-content/cache/min/1/wp-content/plugins/wp-search-with-algolia/css/algolia-autocomplete.css",
				],
			},
		},
		{
			name: "ProfilePress",
			page: {
				resources: [
					"https://easydns.com/wp-content/plugins/wp-user-avatar/assets/css/frontend.min.css",
				],
			},
		},
		{
			name: "Categories Images",
			page: {
				resources: [
					"https://www.zaiim.com/wp-content/plugins/categories-images/assets/css/zci-styles.css",
				],
			},
		},
		{
			name: "Click to Chat",
			page: {
				resources: [
					"https://www.nic.do/wp-content/plugins/click-to-chat-for-whatsapp/new/inc/assets/css/main.css",
				],
			},
		},
		{
			name: "Joinchat",
			page: {
				resources: [
					"https://www.centrinosoft.com/wp-content/plugins/creame-whatsapp-me/public/css/joinchat-btn.min.css",
				],
			},
		},
		{
			name: "Content Views",
			page: {
				resources: [
					"https://www.raptureready.com/wp-content/plugins/content-views-query-and-display-post-page/public/assets/css/cv.css",
				],
			},
		},
		{
			name: "Contextual Related Posts",
			page: {
				resources: [
					"https://darknaija.com/wp-content/plugins/contextual-related-posts/includes/frontend/css/thumbs-grid.min.css",
				],
			},
		},
		{
			name: "DearFlip",
			page: {
				resources: [
					"https://www.cio.com/wp-content/plugins/dflip/assets/css/dflip.min.css",
				],
			},
		},
		{
			name: "Drag and Drop Multiple File Upload for Contact Form 7",
			page: {
				resources: [
					"https://nou.edu.ng/wp-content/plugins/drag-and-drop-multiple-file-upload-contact-form-7/assets/css/dnd-upload-cf7.css",
				],
			},
		},
		{
			name: "Firelight Lightbox",
			page: {
				resources: [
					"https://ozoneproject.com/wp-content/plugins/easy-fancybox/fancybox/1.5.4/jquery.fancybox.min.css",
				],
			},
		},
		{
			name: "FlowPaper",
			page: {
				resources: [
					"https://www.icims.com/wp-content/plugins/flowpaper-lite-pdf-flipbook/assets/lity/lity.min.js",
				],
			},
		},
		{
			name: "GeotargetingWP",
			page: {
				resources: [
					"https://easydns.com/wp-content/plugins/geotargetingwp/public/css/geotarget-public.min.css",
				],
			},
		},
		{
			name: "HandL UTM Grabber",
			page: {
				resources: [
					"https://firmable.ai/wp-content/plugins/handl-utm-grabber-v3/js/js.cookie.js",
				],
			},
		},
		{
			name: "Smart Slider 3",
			page: {
				resources: [
					"https://www.dimensions.ai/wp-content/plugins/nextend-smart-slider3-pro/Public/SmartSlider3/Application/Frontend/Assets/dist/smartslider.min.css",
				],
			},
		},
		{
			name: "PDF Poster",
			page: {
				resources: [
					"https://www.inquirer.net/wp-content/cache/min/1/wp-content/plugins/pdf-poster/build/public.css",
				],
			},
		},
		{
			name: "Plethora Tabs + Accordions",
			page: {
				resources: [
					"https://www.imaginelearning.com/wp-content/plugins/plethora-tabs-accordions/build/style-index.css",
				],
			},
		},
		{
			name: "Polylang",
			page: {
				resources: [
					"https://www.politico.eu/wp-content/plugins/polylang/css/build/language-switcher.min.css",
				],
			},
		},
		{
			name: "Popups for Divi",
			page: {
				resources: [
					"https://nou.edu.ng/wp-content/plugins/popups-for-divi/styles/front.min.css",
				],
			},
		},
		{
			name: "Rate My Post",
			page: {
				resources: [
					"https://gisomusic.com/wp-content/plugins/rate-my-post/public/css/fonts/ratemypost.ttf",
				],
			},
		},
		{
			name: "Simple CAPTCHA with Cloudflare Turnstile",
			page: {
				resources: [
					"https://www.portaltemponovo.com.br/wp-content/plugins/simple-cloudflare-turnstile/js/integrations/elementor-forms.js",
				],
			},
		},
		{
			name: "Simple Lightbox",
			page: {
				resources: [
					"https://www.raptureready.com/wp-content/plugins/simple-lightbox/client/css/app.css",
				],
			},
		},
		{
			name: "Hubbub",
			page: {
				resources: [
					"https://www.grow.me/wp-content/plugins/social-pug/assets/dist/style-frontend-pro.css",
				],
			},
		},
		{
			name: "TotalSurvey",
			page: {
				resources: [
					"https://www.state.gov/wp-content/plugins/total-survey-pro/assets/frontend/loading.css",
				],
			},
		},
		{
			name: "WooCommerce PayPal Payments",
			page: {
				resources: [
					"https://industries.ma/wp-content/plugins/woocommerce-paypal-payments/assets/ppcp-blocks-css-mini-cart-buttons.css",
				],
			},
		},
		{
			name: "WooCommerce Subscriptions",
			page: {
				resources: [
					"https://www.visualcapitalist.com/wp-content/plugins/woocommerce-subscriptions/build/apfs-frontend.css",
				],
			},
		},
		{
			name: "Google Analytics for WooCommerce",
			page: {
				resources: [
					"https://www.poynter.org/wp-content/plugins/woocommerce-google-analytics-integration/assets/js/build/main.js",
				],
			},
		},
		{
			name: "Divi Carousel Lite",
			page: {
				resources: [
					"https://nou.edu.ng/wp-content/plugins/wow-carousel-for-divi-lite/assets/libs/slick/slick.min.css",
				],
			},
		},
		{
			name: "WP Accessibility",
			page: {
				resources: [
					"https://dca.gob.gt/wp-content/plugins/wp-accessibility/toolbar/fonts/css/a11y-toolbar.css",
				],
			},
		},
		{
			name: "Bootstrap Blocks",
			page: {
				resources: [
					"https://wlvpn.com/wp-content/plugins/wp-bootstrap-blocks/build/style-index.css",
				],
			},
		},
		{
			name: "WP Dark Mode",
			page: {
				resources: [
					"https://www.antarvasna3.com/wp-content/plugins/wp-dark-mode/assets/css/app.min.css",
				],
			},
		},
		{
			name: "WP Media Folder",
			page: {
				resources: [
					"https://www.coxautoinc.com/wp-content/plugins/wp-media-folder/assets/css/display-gallery/magnific-popup.css",
				],
			},
		},
		{
			name: "WP RSS Aggregator",
			page: {
				resources: [
					"https://mariadb.org/wp-content/plugins/wp-rss-aggregator/core/css/jquery-colorbox.css",
				],
			},
		},
		{
			name: "Toolset",
			page: {
				resources: [
					"https://www.gsu.edu/wp-content/plugins/wp-views/embedded/res/css/wpv-pagination.css",
				],
			},
		},
		{
			name: "WPConsent",
			page: {
				resources: [
					"https://athemes.com/wp-content/plugins/wpconsent-premium/build/frontend-pro.js",
				],
			},
		},
		{
			name: "Sentry for WordPress",
			page: {
				resources: [
					"https://cdn.searchenginejournal.com/wp-content/plugins/wp-sentry-integration/public/wp-sentry-browser.tracing.min.js",
				],
			},
		},
		{
			name: "WP Video Popup",
			page: {
				resources: [
					"https://www.northeastern.edu/wp-content/plugins/responsive-youtube-vimeo-popup/assets/css/wp-video-popup.css",
				],
			},
		},
		{
			name: "Performance Lab",
			page: { meta: { generator: "performance-lab 3.1.0; plugins: " } },
		},
		{
			name: "Safe Report Comments",
			page: {
				resources: [
					"https://hackaday.com/wp-content/plugins/safe-report-comments/js/ajax.js",
				],
			},
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "Ajax Search Lite",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/ajax-search-pro/css/style.basic.css",
				],
			},
		},
		{ name: "Ajax Search Lite", page: { js: { __ASL__: true } } },
		{
			name: "Easy Digital Downloads",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/easy-digital-downloads-addon/style.css",
				],
			},
		},
		{
			name: "LayerSlider",
			page: { meta: { generator: "Powered by Slider Revolution 6.7.38" } },
		},
		{
			name: "LayerSlider",
			page: { resources: ["https://example.com/js/layerslider.js"] },
		},
		{
			name: "Visual Composer Website Builder",
			page: {
				meta: {
					generator:
						"Powered by Visual Composer - drag and drop page builder for WordPress.",
				},
			},
		},
		{
			name: "Visual Composer Website Builder",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/js_composer/assets/css/js_composer.min.css",
				],
			},
		},
		{
			name: "Redux Framework",
			page: { js: { "Redux.combineReducers": true } },
		},
		{ name: "Redux Framework", page: { meta: { generator: "Redux" } } },
		{
			name: "AddToAny Share Buttons",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/add-to-any-extra/style.css",
				],
			},
		},
		{
			name: "AddToAny Share Buttons",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-add-to-any/style.css",
				],
			},
		},
		{
			name: "EWWW Image Optimizer",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/ewww-image-optimizer-extra/style.css",
				],
			},
		},
		{
			name: "EWWW Image Optimizer",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-ewww-image-optimizer/style.css",
				],
			},
		},
		{
			name: "Smush",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-smushit-extra/style.css",
				],
			},
		},
		{
			name: "Smush",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wp-smushit/style.css",
				],
			},
		},
		{
			name: "SVG Support",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/svg-support-extra/style.css",
				],
			},
		},
		{
			name: "SVG Support",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-svg-support/style.css",
				],
			},
		},
		{
			name: "a3 Lazy Load",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/a3-lazy-load-extra/style.css",
				],
			},
		},
		{
			name: "a3 Lazy Load",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-a3-lazy-load/style.css",
				],
			},
		},
		{
			name: "Beaver Builder",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/bb-plugin/font-awesome/all.min.css",
				],
			},
		},
		{
			name: "Beaver Builder",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/bb-plugin-extra/style.css",
				],
			},
		},
		{
			name: "Beaver Builder",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-bb-plugin/style.css",
				],
			},
		},
		{
			name: "Carousel Slider Block for Gutenberg",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/carousel-block-extra/style.css",
				],
			},
		},
		{
			name: "Carousel Slider Block for Gutenberg",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-carousel-block/style.css",
				],
			},
		},
		{
			name: "WP Consent API",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-consent-api-extra/style.css",
				],
			},
		},
		{
			name: "WP Consent API",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wp-consent-api/style.css",
				],
			},
		},
		{
			name: "Conditional Fields for Contact Form 7",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/cf7-conditional-fields-extra/style.css",
				],
			},
		},
		{
			name: "Conditional Fields for Contact Form 7",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-cf7-conditional-fields/style.css",
				],
			},
		},
		{
			name: "CF7 Apps",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/contact-form-7-honeypot-extra/style.css",
				],
			},
		},
		{
			name: "CF7 Apps",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-contact-form-7-honeypot/style.css",
				],
			},
		},
		{
			name: "JetEngine",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/jet-engine-extra/style.css",
				],
			},
		},
		{
			name: "JetEngine",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-jet-engine/style.css",
				],
			},
		},
		{
			name: "JetMenu",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/jet-menu/font-awesome/all.min.css",
				],
			},
		},
		{
			name: "JetMenu",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/jet-menu-extra/style.css",
				],
			},
		},
		{
			name: "JetMenu",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-jet-menu/style.css",
				],
			},
		},
		{
			name: "JetSearch",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/jet-search-extra/style.css",
				],
			},
		},
		{
			name: "JetSearch",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-jet-search/style.css",
				],
			},
		},
		{
			name: "JetSmartFilters",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/jet-smart-filters-extra/style.css",
				],
			},
		},
		{
			name: "JetSmartFilters",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-jet-smart-filters/style.css",
				],
			},
		},
		{
			name: "JetTabs",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/jet-tabs-extra/style.css",
				],
			},
		},
		{
			name: "JetTabs",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-jet-tabs/style.css",
				],
			},
		},
		{
			name: "Menu Icons",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/menu-icons/font-awesome/all.min.css",
				],
			},
		},
		{
			name: "Menu Icons",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/menu-icons-extra/style.css",
				],
			},
		},
		{
			name: "Menu Icons",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-menu-icons/style.css",
				],
			},
		},
		{
			name: "Premium Addons for Elementor",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/premium-addons-for-elementor-extra/style.css",
				],
			},
		},
		{
			name: "Premium Addons for Elementor",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-premium-addons-for-elementor/style.css",
				],
			},
		},
		{
			name: "PublishPress Taxonomies",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/simple-tags-extra/style.css",
				],
			},
		},
		{
			name: "PublishPress Taxonomies",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-simple-tags/style.css",
				],
			},
		},
		{
			name: "Super Progressive Web Apps",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/super-progressive-web-apps-extra/style.css",
				],
			},
		},
		{
			name: "Super Progressive Web Apps",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-super-progressive-web-apps/style.css",
				],
			},
		},
		{
			name: "Unlimited Elements for Elementor",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/unlimited-elements-for-elementor/font-awesome/all.min.css",
				],
			},
		},
		{
			name: "Unlimited Elements for Elementor",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/unlimited-elements-for-elementor-extra/style.css",
				],
			},
		},
		{
			name: "Unlimited Elements for Elementor",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-unlimited-elements-for-elementor/style.css",
				],
			},
		},
		{
			name: "WP-Polls",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-polls-extra/style.css",
				],
			},
		},
		{
			name: "WP-Polls",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wp-polls/style.css",
				],
			},
		},
		{
			name: "AffiliateWP",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/affiliate-wp-extra/style.css",
				],
			},
		},
		{
			name: "AffiliateWP",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-affiliate-wp/style.css",
				],
			},
		},
		{
			name: "Astra Pro",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/astra-addon-extra/style.css",
				],
			},
		},
		{
			name: "Astra Pro",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-astra-addon/style.css",
				],
			},
		},
		{
			name: "HappyAddons",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/happy-elementor-addons-extra/style.css",
				],
			},
		},
		{
			name: "HappyAddons",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-happy-elementor-addons/style.css",
				],
			},
		},
		{
			name: "Highlighting Code Block",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/highlighting-code-block-extra/style.css",
				],
			},
		},
		{
			name: "Highlighting Code Block",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-highlighting-code-block/style.css",
				],
			},
		},
		{
			name: "Spectra",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/ultimate-addons-for-gutenberg-extra/style.css",
				],
			},
		},
		{
			name: "Spectra",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-ultimate-addons-for-gutenberg/style.css",
				],
			},
		},
		{
			name: "Widget Options",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/widget-options-extra/style.css",
				],
			},
		},
		{
			name: "Widget Options",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-widget-options/style.css",
				],
			},
		},
		{
			name: "wpDataTables",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wpdatatables-extra/style.css",
				],
			},
		},
		{
			name: "wpDataTables",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wpdatatables/style.css",
				],
			},
		},
		{
			name: "AM LottiePlayer",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/am-lottieplayer-extra/style.css",
				],
			},
		},
		{
			name: "AM LottiePlayer",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-am-lottieplayer/style.css",
				],
			},
		},
		{
			name: "Animate It!",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/animate-it-extra/style.css",
				],
			},
		},
		{
			name: "Animate It!",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-animate-it/style.css",
				],
			},
		},
		{
			name: "Dynamic Visibility for Elementor",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/dynamic-visibility-for-elementor-extra/style.css",
				],
			},
		},
		{
			name: "Dynamic Visibility for Elementor",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-dynamic-visibility-for-elementor/style.css",
				],
			},
		},
		{
			name: "Dynamic Conditions",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/dynamicconditions-extra/style.css",
				],
			},
		},
		{
			name: "Dynamic Conditions",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-dynamicconditions/style.css",
				],
			},
		},
		{
			name: "EmbedPress",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/embedpress-extra/style.css",
				],
			},
		},
		{
			name: "EmbedPress",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-embedpress/style.css",
				],
			},
		},
		{
			name: "Enlighter",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/enlighter-extra/style.css",
				],
			},
		},
		{
			name: "Enlighter",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-enlighter/style.css",
				],
			},
		},
		{
			name: "Link Whisper",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/link-whisper-extra/style.css",
				],
			},
		},
		{
			name: "Link Whisper",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-link-whisper/style.css",
				],
			},
		},
		{
			name: "MC4WP",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/mailchimp-for-wp-extra/style.css",
				],
			},
		},
		{
			name: "MC4WP",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-mailchimp-for-wp/style.css",
				],
			},
		},
		{
			name: "Nelio A/B Testing",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/nelio-ab-testing-extra/style.css",
				],
			},
		},
		{
			name: "Nelio A/B Testing",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-nelio-ab-testing/style.css",
				],
			},
		},
		{
			name: "Meta pixel for WordPress",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/official-facebook-pixel-extra/style.css",
				],
			},
		},
		{
			name: "Meta pixel for WordPress",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-official-facebook-pixel/style.css",
				],
			},
		},
		{
			name: "PowerPack for Elementor",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/powerpack-elements-extra/style.css",
				],
			},
		},
		{
			name: "PowerPack for Elementor",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-powerpack-elements/style.css",
				],
			},
		},
		{
			name: "Profile Builder",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/profile-builder-extra/style.css",
				],
			},
		},
		{
			name: "Profile Builder",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-profile-builder/style.css",
				],
			},
		},
		{
			name: "Salient Core",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/salient-core-extra/style.css",
				],
			},
		},
		{
			name: "Salient Core",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-salient-core/style.css",
				],
			},
		},
		{
			name: "Simple Banner",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/simple-banner-extra/style.css",
				],
			},
		},
		{
			name: "Simple Banner",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-simple-banner/style.css",
				],
			},
		},
		{
			name: "SiteOrigin Widgets Bundle",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/so-widgets-bundle/font-awesome/all.min.css",
				],
			},
		},
		{
			name: "SiteOrigin Widgets Bundle",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/so-widgets-bundle-extra/style.css",
				],
			},
		},
		{
			name: "SiteOrigin Widgets Bundle",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-so-widgets-bundle/style.css",
				],
			},
		},
		{
			name: "UberMenu",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/ubermenu/font-awesome/all.min.css",
				],
			},
		},
		{
			name: "UberMenu",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/ubermenu-extra/style.css",
				],
			},
		},
		{
			name: "UberMenu",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-ubermenu/style.css",
				],
			},
		},
		{
			name: "Ultimate Blocks",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/ultimate-blocks-extra/style.css",
				],
			},
		},
		{
			name: "Ultimate Blocks",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-ultimate-blocks/style.css",
				],
			},
		},
		{
			name: "WebToffee GDPR Cookie Consent",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/webtoffee-gdpr-cookie-consent-extra/style.css",
				],
			},
		},
		{
			name: "WebToffee GDPR Cookie Consent",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-webtoffee-gdpr-cookie-consent/style.css",
				],
			},
		},
		{
			name: "WP Popups",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-popups-lite-extra/style.css",
				],
			},
		},
		{
			name: "WP Popups",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wp-popups-lite/style.css",
				],
			},
		},
		{
			name: "WP Search with Algolia",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-search-with-algolia-extra/style.css",
				],
			},
		},
		{
			name: "WP Search with Algolia",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wp-search-with-algolia/style.css",
				],
			},
		},
		{
			name: "ProfilePress",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-user-avatar-extra/style.css",
				],
			},
		},
		{
			name: "ProfilePress",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wp-user-avatar/style.css",
				],
			},
		},
		{
			name: "Categories Images",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/categories-images-extra/style.css",
				],
			},
		},
		{
			name: "Categories Images",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-categories-images/style.css",
				],
			},
		},
		{
			name: "Click to Chat",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/click-to-chat-for-whatsapp-extra/style.css",
				],
			},
		},
		{
			name: "Click to Chat",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-click-to-chat-for-whatsapp/style.css",
				],
			},
		},
		{
			name: "Joinchat",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/creame-whatsapp-me-extra/style.css",
				],
			},
		},
		{
			name: "Joinchat",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-creame-whatsapp-me/style.css",
				],
			},
		},
		{
			name: "Content Views",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/content-views-query-and-display-post-page-extra/style.css",
				],
			},
		},
		{
			name: "Content Views",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-content-views-query-and-display-post-page/style.css",
				],
			},
		},
		{
			name: "Contextual Related Posts",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/contextual-related-posts-extra/style.css",
				],
			},
		},
		{
			name: "Contextual Related Posts",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-contextual-related-posts/style.css",
				],
			},
		},
		{
			name: "DearFlip",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/dflip-extra/style.css",
				],
			},
		},
		{
			name: "DearFlip",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-dflip/style.css",
				],
			},
		},
		{
			name: "Drag and Drop Multiple File Upload for Contact Form 7",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/drag-and-drop-multiple-file-upload-contact-form-7-extra/style.css",
				],
			},
		},
		{
			name: "Drag and Drop Multiple File Upload for Contact Form 7",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-drag-and-drop-multiple-file-upload-contact-form-7/style.css",
				],
			},
		},
		{
			name: "Firelight Lightbox",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/easy-fancybox-extra/style.css",
				],
			},
		},
		{
			name: "Firelight Lightbox",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-easy-fancybox/style.css",
				],
			},
		},
		{
			name: "FlowPaper",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/flowpaper-lite-pdf-flipbook-extra/style.css",
				],
			},
		},
		{
			name: "FlowPaper",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-flowpaper-lite-pdf-flipbook/style.css",
				],
			},
		},
		{
			name: "GeotargetingWP",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/geotargetingwp-extra/style.css",
				],
			},
		},
		{
			name: "GeotargetingWP",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-geotargetingwp/style.css",
				],
			},
		},
		{
			name: "HandL UTM Grabber",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/handl-utm-grabber-extra/style.css",
				],
			},
		},
		{
			name: "HandL UTM Grabber",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-handl-utm-grabber/style.css",
				],
			},
		},
		{
			name: "Smart Slider 3",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/smart-slider-3-extra/style.css",
				],
			},
		},
		{
			name: "Smart Slider 3",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-smart-slider-3/style.css",
				],
			},
		},
		{
			name: "PDF Poster",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/pdf-poster-extra/style.css",
				],
			},
		},
		{
			name: "PDF Poster",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-pdf-poster/style.css",
				],
			},
		},
		{
			name: "Plethora Tabs + Accordions",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/plethora-tabs-accordions-extra/style.css",
				],
			},
		},
		{
			name: "Plethora Tabs + Accordions",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-plethora-tabs-accordions/style.css",
				],
			},
		},
		{
			name: "Polylang",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/polylang-extra/style.css",
				],
			},
		},
		{
			name: "Polylang",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-polylang/style.css",
				],
			},
		},
		{
			name: "Popups for Divi",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/popups-for-divi-extra/style.css",
				],
			},
		},
		{
			name: "Popups for Divi",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-popups-for-divi/style.css",
				],
			},
		},
		{
			name: "Rate My Post",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/rate-my-post-extra/style.css",
				],
			},
		},
		{
			name: "Rate My Post",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-rate-my-post/style.css",
				],
			},
		},
		{
			name: "Simple CAPTCHA with Cloudflare Turnstile",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/simple-cloudflare-turnstile-extra/style.css",
				],
			},
		},
		{
			name: "Simple CAPTCHA with Cloudflare Turnstile",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-simple-cloudflare-turnstile/style.css",
				],
			},
		},
		{
			name: "Simple Lightbox",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/simple-lightbox-extra/style.css",
				],
			},
		},
		{
			name: "Simple Lightbox",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-simple-lightbox/style.css",
				],
			},
		},
		{
			name: "Hubbub",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/social-pug-extra/style.css",
				],
			},
		},
		{
			name: "Hubbub",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-social-pug/style.css",
				],
			},
		},
		{
			name: "TotalSurvey",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/totalsurvey-extra/style.css",
				],
			},
		},
		{
			name: "TotalSurvey",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-totalsurvey/style.css",
				],
			},
		},
		{
			name: "WooCommerce PayPal Payments",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/woocommerce-paypal-payments-extra/style.css",
				],
			},
		},
		{
			name: "WooCommerce PayPal Payments",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-woocommerce-paypal-payments/style.css",
				],
			},
		},
		{
			name: "WooCommerce Subscriptions",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/woocommerce-subscriptions-extra/style.css",
				],
			},
		},
		{
			name: "WooCommerce Subscriptions",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-woocommerce-subscriptions/style.css",
				],
			},
		},
		{
			name: "Google Analytics for WooCommerce",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/woocommerce-google-analytics-integration-extra/style.css",
				],
			},
		},
		{
			name: "Google Analytics for WooCommerce",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-woocommerce-google-analytics-integration/style.css",
				],
			},
		},
		{
			name: "Divi Carousel Lite",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wow-carousel-for-divi-lite-extra/style.css",
				],
			},
		},
		{
			name: "Divi Carousel Lite",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wow-carousel-for-divi-lite/style.css",
				],
			},
		},
		{
			name: "WP Accessibility",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-accessibility-extra/style.css",
				],
			},
		},
		{
			name: "WP Accessibility",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wp-accessibility/style.css",
				],
			},
		},
		{
			name: "Bootstrap Blocks",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-bootstrap-blocks-extra/style.css",
				],
			},
		},
		{
			name: "Bootstrap Blocks",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wp-bootstrap-blocks/style.css",
				],
			},
		},
		{
			name: "WP Dark Mode",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-dark-mode-extra/style.css",
				],
			},
		},
		{
			name: "WP Dark Mode",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wp-dark-mode/style.css",
				],
			},
		},
		{
			name: "WP Media Folder",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-media-folder-extra/style.css",
				],
			},
		},
		{
			name: "WP Media Folder",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wp-media-folder/style.css",
				],
			},
		},
		{
			name: "WP RSS Aggregator",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-rss-aggregator-extra/style.css",
				],
			},
		},
		{
			name: "WP RSS Aggregator",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wp-rss-aggregator/style.css",
				],
			},
		},
		{
			name: "Toolset",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-views-extra/style.css",
				],
			},
		},
		{
			name: "Toolset",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wp-views/style.css",
				],
			},
		},
		{
			name: "WPConsent",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wpconsent-premium-extra/style.css",
				],
			},
		},
		{
			name: "WPConsent",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wpconsent-premium/style.css",
				],
			},
		},
		{
			name: "Sentry for WordPress",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/wp-sentry-integration-extra/style.css",
				],
			},
		},
		{
			name: "Sentry for WordPress",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-wp-sentry-integration/style.css",
				],
			},
		},
		{
			name: "WP Video Popup",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/responsive-youtube-vimeo-popup-extra/style.css",
				],
			},
		},
		{
			name: "WP Video Popup",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-responsive-youtube-vimeo-popup/style.css",
				],
			},
		},
		{
			name: "Performance Lab",
			page: { meta: { generator: "webp-uploads 2.7.1" } },
		},
		{
			name: "Safe Report Comments",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/safe-report-comments-extra/style.css",
				],
			},
		},
		{
			name: "Safe Report Comments",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/my-safe-report-comments/style.css",
				],
			},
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
