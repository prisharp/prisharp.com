import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("a /content/dam/ path alone does not claim AEM", () => {
	const html = '<img src="/content/dam/photo.jpg">';
	assert.deepEqual(names(detect(page({ html }), technologies)), []);
});

test("platforms and frameworks, from what each writes into its pages", () => {
	/** @type {[string, object][]} */
	const cases = [
		[
			"Wix",
			{
				meta: { generator: "Wix.com Website Builder" },
				jsPrefix: ["webpackJsonp__wix_thunderbolt"],
			},
		],
		["Wix", { headers: { "x-wix-request-id": "1795811754.00186" } }],
		[
			"Squarespace",
			{ html: "<head><!-- This is Squarespace. --><!-- www -->" },
		],
		["Squarespace", { js: { "Static.SQUARESPACE_CONTEXT": true } }],
		[
			"Drupal 10",
			{ meta: { generator: "Drupal 10 (https://www.drupal.org)" } },
		],
		[
			"Drupal 11",
			{ headers: { "x-generator": "Drupal 11 (https://www.drupal.org)" } },
		],
		["Drupal", { js: { drupalSettings: true, "Drupal.behaviors": true } }],
		[
			"Joomla",
			{ meta: { generator: "Joomla! - Open Source Content Management" } },
		],
		["Joomla", { dom: { "script.joomla-script-options|": true } }],
		["Ruby on Rails", { meta: { "csrf-param": "authenticity_token" } }],
		[
			"Ruby on Rails",
			{
				resources: [
					"https://example.com/rails/active_storage/blobs/redirect/eyJf/a.png",
				],
			},
		],
		["Express", { headers: { "x-powered-by": "Express" } }],
		[
			"AMP 2608201643000",
			{
				dom: {
					"html[amp], html[⚡]|": true,
					"html[amp-version]|amp-version": "2608201643000",
				},
			},
		],
		["AMP", { resources: ["https://cdn.ampproject.org/v0.js"] }],
		["AngularJS 1.8.3", { js: { "angular.version.full": "1.8.3" } }],
		[
			"AngularJS",
			{
				dom: { "[ng-app], [data-ng-app]|": true },
				classes: ["ng-scope", "ng-binding"],
			},
		],
		[
			"Stimulus 3.2.1",
			{
				script: scripts(
					"/*\nStimulus 3.2.1\nCopyright © 2023 Basecamp, LLC\n */",
				),
			},
		],
		["Stimulus", { js: { "Stimulus.router": true } }],
		["Stimulus", { dom: { "[data-action*='->'][data-action*='#']|": true } }],
		["Next.js App Router", { js: { __next_f: true } }],
	];
	for (const [name, evidence] of cases) {
		const found = names(detect(page(evidence), technologies));
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("MediaWiki reads its version from the generator", () => {
	const meta = { generator: "MediaWiki 1.46.0-wmf.3" };
	assert.deepEqual(names(detect(page({ meta }), technologies)), [
		"MediaWiki 1.46.0",
	]);
});

test("Ghost reads its version from the generator", () => {
	const found = names(
		detect(
			page({
				meta: { generator: "Ghost 6.76" },
				resources: [
					"https://cdn.jsdelivr.net/ghost/portal@~2.72/umd/portal.min.js",
				],
			}),
			technologies,
		),
	);
	assert.deepEqual(found, ["Ghost 6.76", "jsDelivr"]);
});

test("headless CMSs, from the hosts they serve a site's files from", () => {
	finds([
		{
			name: "Contentful",
			page: {
				resources: [
					"https://images.ctfassets.net/spoqsaf9291f/4KBpzIRuWO9Bkoho07RwHW/7e608b80b697431b92ffb144e545cf3c/Ramp.svg",
				],
			},
		},
		{
			name: "Contentful",
			page: {
				resources: [
					"https://videos.ctfassets.net/vh7r69kgcki3/5EsdYH9l0ooKN200kbmqXM/e52a71759ae170e513ac7ebb9509c4c0/BF26_Web_Desktop-Mobile_656x306.mp4",
				],
			},
		},
		{
			name: "Prismic",
			page: {
				resources: [
					"https://images.prismic.io/tedconf/gBRUrERWYSmL4N1f_CopyofTEDMembership_EOY_Banners-Spotlight_01.png?auto=format&fit=max&w=640&q=80",
				],
			},
		},
		{
			name: "Prismic",
			page: {
				resources: [
					"https://static.cdn.prismic.io/prismic.js?repo=tedconf&v=5",
				],
			},
		},
		{
			name: "Storyblok",
			page: {
				resources: [
					"https://a.storyblok.com/f/88751/879x1000/d164affb06/image-1.png/m/330x375/",
				],
			},
		},
		{
			name: "Builder.io",
			page: {
				resources: [
					"https://cdn.builder.io/api/v1/image/assets%2FYJIGb4i01jvw0SRdL5Bt%2F3213fa1d40e442f2a5664ea8cf32b1ac?format=webp&width=720",
				],
			},
		},
		{
			name: "Strapi",
			page: {
				resources: [
					"https://automatic-life-0194aa0342.media.strapiapp.com/contentmanager_b606ef1912.mp4",
				],
			},
		},
		{
			name: "Directus",
			page: {
				resources: [
					"https://marketing.directus.app/assets/84732eaa-2917-4aea-a105-73c5b11939dc",
				],
			},
		},
		{
			name: "DatoCMS",
			page: {
				resources: [
					"https://www.datocms-assets.com/205/1755592435-overnice.png?fit=clamp&h=150&w=350",
				],
			},
		},
		{
			name: "Contentstack",
			page: {
				resources: [
					"https://eu-images.contentstack.com/v3/assets/bltbf870239bc7d9f91/blta69df07df1dbe0af/6b095ade96c6ca751a4f5e99/20261113_Black-Weekend-Sale_onsite_buehne-desktop.png",
				],
			},
		},
		{
			name: "Hygraph",
			page: {
				resources: [
					"https://eu-central-1-shared-euc1-02.graphassets.com/AvHQ3RDvFSousA8iwElOKz/9LbOVOtYTyeeLELmLCc9",
				],
			},
		},
	]);
});

test("a CMS's image behind Next.js's image proxy is still that CMS", () => {
	finds([
		{
			name: "Contentstack",
			page: {
				resources: [
					"https://www.weinfreunde.de/_next/image/?url=https%3A%2F%2Feu-images.contentstack.com%2Fv3%2Fassets%2Fbltbf870239bc7d9f91%2Fblt89e5b3cfb1147105%2F6a61dd0f6948c72b907b16b6%2Fweinfreunde.png&w=1920&q=75",
				],
			},
		},
		{
			name: "Contentful",
			page: {
				resources: [
					"https://example.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2Fspoqsaf9291f%2F6gu2Rybt4VdhS2GEEA99PO%2Fda29ed051a3b0821f5dac4868dcb4403%2Flogo.svg&w=256&q=75",
				],
			},
		},
	]);
});

test("a CMS's name in a link or a file name is not that CMS", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://www.contentful.com/developers/docs/",
					"https://prismic.io/docs",
					"https://www.storyblok.com/docs",
					"https://example.com/images/strapiapp.com-logo.png",
					"https://directus.io/docs/assets",
				],
			}),
			technologies,
		),
	);
	for (const name of [
		"Contentful",
		"Prismic",
		"Storyblok",
		"Strapi",
		"Directus",
	]) {
		assert.ok(!found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("EmDash from its media route, and Strapi from its cloud API in a site's code", () => {
	finds([
		{
			name: "EmDash",
			page: {
				resources: [
					"https://blog.cloudflare.com/_image?href=https%3A%2F%2Fblog.cloudflare.com%2F_emdash%2Fapi%2Fmedia%2Ffile%2F01M87EH",
					"https://blog.cloudflare.com/_emdash/api/media/file/01KXJHDG7CJT3B3133XAY31N",
				],
			},
		},
		{
			name: "Strapi",
			page: {
				script: scripts(
					'fetch("https://better-animal-d658c56969.strapiapp.com/api/upload",{method:"POST"})',
				),
			},
		},
	]);
	// a post that links to either is neither
	const found = names(
		detect(
			page({
				resources: ["https://example.com/blog/emdash-vs-wordpress"],
				script: scripts('const docs="https://docs.strapi.io/cms/api/rest"'),
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("EmDash"));
	assert.ok(!found.includes("Strapi"));
});

test("EmDash from the variable its image captions are styled from", () => {
	finds([
		{
			name: "EmDash",
			page: {
				css: ".emdash-image[data-astro-cid-lw3pooj5] figcaption[data-astro-cid-lw3pooj5]{color:var(--emdash-caption-color,var(--color-muted,#666))}",
			},
		},
	]);
	// a site's own class for an em dash is not the CMS
	const found = names(
		detect(page({ css: ".emdash{margin:0 .1em}.emdash-code{}" }), technologies),
	);
	assert.ok(!found.includes("EmDash"));
});

test("Craft CMS, Statamic, Umbraco, Silverstripe and Payload, from what each sends or serves", () => {
	finds([
		// arabicacoffee.hk, kappaalphatheta.org and barefootcontessa.com
		{
			name: "Craft CMS",
			page: { headers: { "x-powered-by": "Craft Commerce,Craft CMS" } },
		},
		// craftcms.com, from a plugin's folder
		{
			name: "Craft CMS",
			page: {
				resources: [
					"https://craftcms.com/cpresources/plugins-onecookieconsent-src-assetbundles-dist-scripts/cookieconsent.js?v=1796159823",
				],
			},
		},
		// mckinnonharris.com and kappaalphatheta.org
		{
			name: "Craft CMS",
			page: {
				resources: [
					"https://www.mckinnonharris.com/cpresources/90af9c3a/js/blitzInjectScript.js?v=1794861577",
				],
			},
		},
		// statamic.com and sidora.ch
		{
			name: "Statamic",
			page: { headers: { "x-powered-by": "PHP/8.3.37, Statamic, PleskLin" } },
		},
		// avs.org
		{
			name: "Umbraco",
			page: {
				resources: [
					"https://www.avs.org/App_Plugins/UmbracoForms/assets/aspnet-client-validation/dist/aspnet-validation.min.js?v=17.7.1",
				],
			},
		},
		// railpen.com, bewiraw.com and beva.org.uk
		{
			name: "Umbraco",
			page: {
				resources: [
					"https://www.railpen.com/media/0f8dt26h/people-walking-platform-1.jpg?width=604&height=377&v=1dc701bea34d0b0&upscale=false&format=webp",
				],
			},
		},
		// umbraco.com
		{
			name: "Umbraco",
			page: {
				resources: ["https://umbraco.com/umbraco/engage/pagedata/ping/"],
			},
		},
		// op.ac.nz
		{
			name: "Silverstripe",
			version: "6.2",
			page: { meta: { generator: "Silverstripe CMS 6.2" } },
		},
		// silverstripe.org, silverstripe.com and op.ac.nz
		{
			name: "Silverstripe",
			page: {
				resources: [
					"https://www.silverstripe.org/_resources/themes/ssv3/js/build.min.js?m=1795471723",
				],
			},
		},
		// payloadcms.com and surveillancewatch.io
		{
			name: "Payload",
			page: { headers: { "x-powered-by": "Next.js, Payload" } },
		},
		// hopenetwork.org
		{
			name: "Payload",
			page: {
				resources: [
					"https://cms.hopenetwork.org/api/media/file/HIS_Circle_Diagram_Animation.mp4",
				],
			},
		},
	]);
});

test("look-alikes of Craft CMS, Umbraco, Silverstripe and Payload claim none of them", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	const none = ["Craft CMS", "Statamic", "Umbraco", "Silverstripe", "Payload"];
	const claims = (overrides) =>
		found(overrides).filter((name) => none.includes(name));
	// a page that only writes about them
	assert.deepEqual(
		claims({
			html: "<p>We build with Craft CMS, Statamic, Umbraco, Silverstripe and Payload.</p>",
		}),
		[],
	);
	// a media folder with no cache key, or a short one, as many sites have
	assert.deepEqual(
		claims({
			resources: [
				"https://example.com/media/a1b2c3d4/photo.jpg",
				"https://example.com/media/a1b2c3d4/photo.jpg?v=3",
				"https://example.com/media/photos/team.jpg?v=1dc701bea34d0b0",
			],
		}),
		[],
	);
	// a _resources folder of another app, with no Silverstripe timestamp
	assert.deepEqual(
		claims({ resources: ["https://example.com/_resources/dist/app.css"] }),
		[],
	);
	// a cpresources path with no hashed folder, and an API for other media
	assert.deepEqual(
		claims({
			resources: [
				"https://example.com/blog/cpresources/intro",
				"https://example.com/api/media/123",
			],
		}),
		[],
	);
	assert.deepEqual(claims({ headers: { "x-powered-by": "Next.js" } }), []);
});

test("ButterCMS and Flotiq, from the addresses they serve a site's media from", () => {
	finds([
		// buttercms.com and key.me
		{
			name: "ButterCMS",
			page: { resources: ["https://cdn.buttercms.com/gegshMvTuWIkaHesISJm"] },
		},
		// flotiq.com, griersontrust.org and codewave.eu
		{
			name: "Flotiq",
			page: {
				resources: [
					"https://api.flotiq.com/image/0x0/_media-86dd1dec-ae01-4a05-87d3-da1707853477.png",
				],
			},
		},
	]);
});

test("ButterCMS's and Flotiq's own scripts and API are not a site's media", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://cdn.buttercms.com/buttercms.min.js",
					"https://api.flotiq.com/api/v1/content/blogpost",
				],
				html: "<p>We moved from ButterCMS to Flotiq.</p>",
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("ButterCMS"));
	assert.ok(!found.includes("Flotiq"));
});

test("WordPress Multisite, from a site's numbered uploads", () => {
	finds([
		{
			name: "WordPress Multisite",
			page: {
				resources: [
					"https://platform.theverge.com/wp-content/uploads/sites/2/2026/12/image.webp?w=128",
				],
			},
		},
	]);
});

test("one WordPress site's uploads are not WordPress Multisite", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://example.com/wp-content/uploads/2026/12/image.webp",
				],
			}),
			technologies,
		),
	);
	assert.ok(found.includes("WordPress"), found.join(", "));
	assert.ok(!found.includes("WordPress Multisite"), found.join(", "));
});

test("Arc XP from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([{ name: "Arc XP", page: { headers: { "x-arc-request-id": "abc" } } }]);
});

test("TYPO3 from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([{ name: "TYPO3", page: { meta: { generator: "TYPO3 CMS" } } }]);
});

test("3 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Brightspot",
			page: {
				resources: [
					"https://assets.brightspot.abebooks.a2z.com/dims4/default/3f23eb8/2147483647/strip/true/crop/1580x760+0+0/resize/936x450!/format/webp/quality/90/?url=http%3A%2F%2Fabebooks-brightspot.s3.us-west-2.amazonaws.com%2Ffa%2Fc9%2F72d3429f4ae39240cc444e556eaa%2Fcarousel-jane-austen.png",
				],
			},
		},
		{
			name: "Quintype",
			page: {
				resources: [
					"https://fea.assettype.com/deccanherald/assets/home-0575fa7fa445b6feb99c.js",
				],
			},
		},
		{ name: "DataLife Engine", page: { js: { dle_login_hash: true } } },
	]);
});

test("HubSpot CMS, from its generator tag and the page it served", () => {
	finds([
		{ name: "HubSpot CMS", page: { meta: { generator: "HubSpot" } } },
		{
			name: "HubSpot CMS",
			page: { headers: { "x-hs-content-id": "95674021836" } },
		},
	]);
});

test("HubSpot CMS is not found on a site that only hosts forms and images with HubSpot", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://48259581.fs1.hubspotusercontent-na1.net/hub/48259581/hubfs/Step1-white.png?width=594&height=64",
					"https://js.hsforms.net/forms/embed/v2.js",
				],
			}),
			technologies,
		),
	);
	assert.deepEqual(found, ["HubSpot Forms"]);
	// an answer from HubSpot that is not a page of its CMS, as on tinypic.com
	assert.deepEqual(
		names(
			detect(
				page({ headers: { "x-hs-portal-id": "149173764" } }),
				technologies,
			),
		),
		[],
	);
});

test("12 CMSs from the crawl, from the headers, tags, globals and addresses of sites built with them", () => {
	const at = (url) => ({ resources: [`https://example.com${url}`] });
	finds([
		{
			name: "Bitrix",
			page: {
				headers: {
					"x-powered-cms":
						"Bitrix Site Manager (489b697de8cc4fa24c30147c6c15d719)",
				},
			},
		},
		{
			name: "Bitrix",
			page: {
				headers: { p3p: 'policyref="/bitrix/p3p.xml", CP="NON DSP COR"' },
			},
		},
		{
			name: "Bitrix",
			page: at("/bitrix/cache/css/s1/main/page_1c5a427d/page.css?179673198"),
		},
		{
			name: "Bitrix",
			page: at("/local/templates/shop/components/bitrix/menu/top/style.css"),
		},
		{
			name: "Sitecore",
			page: at("/en-za/-/media/images/icon-tag.svg?la=en-gb&hash=CE947204"),
		},
		{ name: "Sitecore", page: at("/-/Media/ScAssets/Images/favicon.ico") },
		{
			name: "Sitecore",
			page: at("/holidays/cms/media/-/jssmedia/Project/Cookie.ashx"),
		},
		{
			name: "Sitecore",
			page: {
				resources: [
					"https://edge.sitecorecloud.io/avidtech-d6a2e9a9/media/images/homepage/2026/hero.jpg",
				],
			},
		},
		{
			name: "Sitecore",
			page: at("/sitecore/api/layout/placeholder/jss?placeholderName=jss-main"),
		},
		{
			name: "Sitecore",
			page: {
				js: { "__NEXT_DATA__.props.pageProps.layoutData.sitecore": true },
			},
		},
		{
			name: "Plone",
			page: { meta: { generator: "Plone - http://plone.com" } },
		},
		{
			name: "Plone",
			version: "6",
			page: { meta: { generator: "Plone 6 - https://plone.org" } },
		},
		{
			name: "Plone",
			page: { headers: { "x-cache-rule": "plone.content.folderView" } },
		},
		{ name: "Plone", page: at("/++plone++castle/less/public/print.css") },
		{
			name: "Optimizely CMS",
			page: at("/globalassets/partner-logos/amazon-3.svg?rmode=max"),
		},
		{
			name: "Optimizely CMS",
			page: at(
				"/cdn-cgi/image/width=96,height=96,format=webp/globalassets/hero.png",
			),
		},
		{
			name: "Optimizely CMS",
			page: at("/contentassets/d6a6a6f6a0ea4b8c8f969e5c63dd7596/outline.svg"),
		},
		{
			name: "Optimizely CMS",
			page: {
				resources: ["https://dl.episerver.net/13.6.1/epi-util/find.js"],
			},
		},
		{
			name: "Ibexa",
			version: "4",
			page: { headers: { "x-powered-by": "Ibexa Open Source v4" } },
		},
		{
			name: "Ibexa",
			version: "3",
			page: { headers: { "x-powered-by": "Ibexa Experience v3" } },
		},
		{
			name: "CivicPlus",
			page: at("/ImageRepository/Document?documentID=7127"),
		},
		{
			name: "CivicPlus",
			page: at("/ImageRepository/Document?documentId=79618"),
		},
		{ name: "Liferay", page: { js: { "Liferay.ThemeDisplay": true } } },
		{
			name: "Liferay",
			page: {
				headers: { "liferay-portal": "Liferay Digital Experience Platform" },
			},
		},
		{
			name: "Liferay",
			version: "7.1.10",
			page: {
				headers: {
					"liferay-portal":
						"Liferay Digital Experience Platform 7.1.10 GA1 (Judson / Build 7110)",
				},
			},
		},
		{ name: "Liferay", page: { headers: { "liferay-portal": "" } } },
		{
			name: "Magnolia",
			page: { headers: { "x-magnolia-registration": "Registered" } },
		},
		{
			name: "Magnolia",
			page: at("/.resources/dhl/webresources/assets/icons/favicon-32x32.png"),
		},
		{
			name: "Magnolia",
			page: at("/c/.imaging/flex/jcr:9f6892b5-7ad0-4218-be93-749d31821d5a/a"),
		},
		{
			name: "Sitefinity",
			version: "14.4.8153.0",
			page: { meta: { generator: "Sitefinity 14.4.8153.0 DX" } },
		},
		{
			name: "Sitefinity",
			page: at(
				"/Frontend-Assembly/Telerik.Sitefinity.Frontend.Search/Mvc/Scripts/SearchBox/Search-box.min.js",
			),
		},
		{
			name: "Sitefinity",
			page: at("/Frontend-Assembly/SitefinityWebApp/Mvc/Scripts/language.js"),
		},
		{
			name: "Kentico",
			page: at("/_content/Kentico.Content.Web.Rcl/Scripts/jquery-3.5.1.js"),
		},
		{
			name: "Kentico",
			page: at("/Kentico.Resource/Activities/KenticoActivityLogger/Logger.js"),
		},
		{
			name: "Kentico",
			page: at("/CMSPages/GetResource.ashx?stylesheetname=main"),
		},
		{
			name: "Kentico",
			page: at("/getmedia/da2a242a-c54e-4af7-9704-0c0fc2523cdb/logo.png"),
		},
		{
			name: "OpenCms",
			version: "22.0.30",
			page: { headers: { server: "OpenCms/22.0.30" } },
		},
		{
			name: "Terminalfour",
			page: { meta: { generator: "Terminalfour" } },
		},
		{
			name: "Terminalfour",
			page: {
				resources: [
					"https://pxl01-tcdie.terminalfour.net/prod01/channel_3/media/tcd/homepage/image.jpg",
				],
			},
		},
	]);
});

test("look-alikes of the 12 CMSs claim none of them", () => {
	const none = [
		"Bitrix",
		"Sitecore",
		"Plone",
		"Optimizely CMS",
		"Ibexa",
		"CivicPlus",
		"Liferay",
		"Magnolia",
		"Sitefinity",
		"Kentico",
		"OpenCms",
		"Terminalfour",
	];
	const claims = (overrides) =>
		detect(page(overrides), technologies)
			.map(({ name }) => name)
			.filter((name) => none.includes(name));
	assert.deepEqual(
		claims({
			resources: [
				// the Bitrix24 chat and form, on any site, and from a company's own
				// Bitrix24
				"https://cdn-ru.bitrix24.ru/b3713987/crm/site_button/loader_33_fwgwrg.js",
				"https://doctor61.bitrix24.ru/bitrix/js/imopenlines/widget/script.min.js",
				"https://bitrix24.ivideon.com/bitrix/js/crm/site/form/dist/app.bundle.min.js",
				// a library a template carries
				"https://example.com/bitrix/templates/shop/css/bootstrap.css",
				// Sitecore's store for media, which other CMSs read too
				"https://tvg-p-001.sitecorecontenthub.cloud/api/public/content/icon.svg",
				"https://example.com/search?from=/-/media/a.png",
				// a tag manager's profile named for the CMS a site had
				"https://tags.rfa.org/rfa-plone/prod/utag.js",
				// Optimizely's A/B testing and product recommendations
				"https://cdn.optimizely.com/js/5042415468281856.js",
				"https://lgeprod.uswe01.productrecs.episerver.net/tracker/tracker.page",
				"https://example.com/contentassets/images/a.svg",
				"https://example.com/ImageRepository/logo.png",
				// Liferay's analytics
				"https://analytics-js-cdn.liferay.com/",
				// another app's .resources folder, on nikkei.com
				"https://www.nikkei.com/.resources/k-components/logo/masthead.rev-b8cf30e.png",
				// Telerik's controls, and Sitefinity's analytics
				"https://example.com/Telerik.Web.UI.WebResource.axd?_TSM_HiddenField_=a",
				"https://cdn.insight.sitefinity.com/sdk/sitefinity-insight-client.min.3.1.44.js",
				"https://example.com/getmedia/logo.png",
				"https://www.federalreserve.gov/js/t4-nav-controller.js",
				"https://www.terminalfour.com/media/logo.svg",
			],
		}),
		[],
	);
	assert.deepEqual(
		claims({
			headers: {
				"content-security-policy":
					"connect-src https://bitrix.info https://*.sitecorecloud.io https://*.civicplus.com",
				server: "nginx",
				"x-powered-by": "PHP/8.3",
			},
			meta: { generator: "Plonebook" },
			js: { "BX.WidgetBitrixVue": true },
			html: "<p>We move sites from Sitecore, Liferay, Kentico, Magnolia, Plone and OpenCms.</p>",
		}),
		[],
	);
});

test("Blogger, vBulletin and XenForo, from their tags, files and root element", () => {
	const template = "html[xmlns\\:expr$='://www.google.com/2005/gml/expr']|";
	finds([
		{ name: "Blogger", page: { meta: { generator: "blogger" } } },
		{
			name: "Blogger",
			page: {
				resources: [
					"https://www.blogger.com/static/v1/widgets/2569955319-widgets.js",
				],
			},
		},
		{ name: "Blogger", page: { dom: { [template]: true } } },
		{
			name: "vBulletin",
			version: "3.8.7",
			page: { meta: { generator: "vBulletin 3.8.7 Beta 1" } },
		},
		{
			name: "vBulletin",
			page: {
				resources: [
					"https://example.com/clientscript/vbulletin_global.js?v=387",
				],
			},
		},
		{
			name: "XenForo",
			version: "2.3",
			page: { dom: { "html#XF[data-app]|data-xf": "2.3" } },
		},
		{ name: "XenForo", page: { dom: { "html#XF[data-app]|data-xf": true } } },
		{ name: "XenForo", page: { dom: { "html#XenForo|": true } } },
	]);
});

test("look-alikes of Blogger, vBulletin and XenForo claim none of them", () => {
	const none = ["Blogger", "vBulletin", "XenForo"];
	const found = detect(
		page({
			meta: { generator: "Bloggerbox" },
			resources: [
				// images from Blogger's store, and another site's feed on blogspot
				"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjgnPnsEg7s8/logo.png",
				"https://4.bp.blogspot.com/-ZOyTm3Ui1xk/WJ-sjSON6GI/s400/logo.gif",
				"https://pyfound.blogspot.com/feeds/posts/default?alt=rss",
				"https://www.blogger.com/about/favicon/apple-touch-icon-57x57.png",
				// a password script copied from vBulletin
				"https://example.com/js/vbulletin_md5.js",
			],
			js: { XF: true, vB: true },
			// Adobe Experience Manager's experience fragments
			html: '<div data-xf-path="/content/experience-fragments/us/header"></div><p>From vBulletin or XenForo to Blogger.</p>',
		}),
		technologies,
	)
		.map(({ name }) => name)
		.filter((name) => none.includes(name));
	assert.deepEqual(found, []);
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "SharePoint",
			page: { headers: { microsoftsharepointteamservices: "16.0.0.19725" } },
		},
		{
			name: "SharePoint",
			page: {
				headers: { sprequestguid: "002658a2-f32a-c03f-1f1b-863907aa3801" },
			},
		},
		{
			name: "SharePoint",
			page: { meta: { generator: "Microsoft SharePoint" } },
		},
		{
			name: "Contensis",
			page: { meta: { generator: "Contensis CMS Version 15.5" } },
		},
		{ name: "Contensis", page: { meta: { generator: "Contensis" } } },
		{
			name: "Contensis",
			page: { headers: { "x-contensis-viewer-groups": "0" } },
		},
		{
			name: "Labrador CMS",
			page: { headers: { "x-labrador-cache-channel": "11815687" } },
		},
		{ name: "Kernel Video Sharing", page: { meta: { generator: "KVS CMS" } } },
		{ name: "Edlio", page: { meta: { generator: "Edlio CMS" } } },
		{
			name: "Edlio",
			page: {
				resources: ["https://deepim.edlioschool.com/common_files/main.css"],
			},
		},
		{ name: "Rhymix", page: { meta: { generator: "Rhymix" } } },
		{ name: "SEOmatic", page: { meta: { generator: "SEOmatic" } } },
		{
			name: "Helix Ultimate",
			page: {
				meta: {
					generator:
						"Helix Ultimate - The Most Popular Joomla! Template Framework.",
				},
			},
		},
		{ name: "Blitz", page: { headers: { "x-powered-by": "Blitz" } } },
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "SharePoint",
			page: { meta: { generator: "Microsoft FrontPage 4.0" } },
		},
		{
			name: "SharePoint",
			page: { resources: ["https://example.sharepoint.com/file.pdf"] },
		},
		{ name: "Contensis", page: { meta: { generator: "Contentful" } } },
		{
			name: "Labrador CMS",
			page: { headers: { "x-cache-channel": "11815687" } },
		},
		{ name: "Kernel Video Sharing", page: { meta: { generator: "KVS" } } },
		{
			name: "Edlio",
			page: { resources: ["https://edlio.com/common_files/main.css"] },
		},
		{
			name: "Edlio",
			page: { resources: ["https://example.com/common_files/main.css"] },
		},
		{ name: "Rhymix", page: { meta: { generator: "XpressEngine" } } },
		{ name: "SEOmatic", page: { meta: { generator: "SEOPress" } } },
		{
			name: "Helix Ultimate",
			page: { meta: { generator: "Joomla! - Open Source Content Management" } },
		},
		{ name: "Blitz", page: { headers: { "x-powered-by": "Blitz.js" } } },
	];
	for (const { name, page: overrides } of cases) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(
			!found.includes(name),
			`${name} from ${JSON.stringify(overrides)}`,
		);
	}
});
