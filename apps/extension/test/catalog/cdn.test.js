import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { names, page, finds } from "../helpers.js";

test("servers and CDNs, from the headers they send", () => {
	const found = (headers) => names(detect(page({ headers }), technologies));
	assert.deepEqual(found({ server: "nginx/1.27.4" }), ["Nginx 1.27.4"]);
	assert.deepEqual(found({ server: "envoy" }), ["Envoy"]);
	assert.deepEqual(found({ "x-fastly-request-id": "abc" }), ["Fastly"]);
	// a Fastly-style name alone is a hint; with Fastly's Varnish it is proof
	assert.deepEqual(found({ "x-served-by": "cache-lis1490051-LIS" }), []);
	assert.deepEqual(
		found({ "x-served-by": "cache-lis1490051-LIS", via: "1.1 varnish" }),
		["Fastly"],
	);
});

test("library CDNs, from the URLs a page loads its files from", () => {
	const found = (...resources) =>
		names(detect(page({ resources }), technologies));
	assert.deepEqual(
		found(
			"https://cdnjs.cloudflare.com/ajax/libs/fontsource-inter/5.2.8/index.min.css",
		),
		["cdnjs"],
	);
	assert.deepEqual(
		found("https://cdn.jsdelivr.net/npm/marked@15/marked.min.js"),
		["jsDelivr"],
	);
	assert.deepEqual(found("https://unpkg.com/htmx.org@2.0.4"), ["unpkg"]);
	assert.deepEqual(
		found("https://ajax.googleapis.com/ajax/libs/jquery/1.8.2/jquery.min.js"),
		["Google Hosted Libraries"],
	);
	// a CDN's address inside another URL, Google's other APIs on the same
	// host, and hosts that only start with the CDN's name
	assert.deepEqual(
		found(
			"https://example.com/proxy/https://unpkg.com/a.js",
			"https://example.com/?u=https://cdn.jsdelivr.net/npm/a",
			"https://ajax.googleapis.com/maps/api/js",
			"https://unpkg.com.example.com/a.js",
			"https://cdnjs.cloudflare.com.example.com/ajax/libs/a.js",
		),
		[],
	);
});

test("Axeptio's own pictures on imgix are not the site using imgix", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://axeptio.imgix.net/2022/01/64b1005a-e876-41b8-ab0b-5cef6f8a6caf.png",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("imgix"));
});

test("CDNs and firewalls, from the headers they send", () => {
	for (const { headers, name } of [
		{ headers: { server: "AkamaiGHost" }, name: "Akamai" },
		{ headers: { "x-akamai-transformed": "9 - 0 pmb=mRUM,2" }, name: "Akamai" },
		{ headers: { "x-akamai-request-id": "6b851fc" }, name: "Akamai" },
		{
			headers: {
				"x-cache":
					"TCP_MEM_HIT from a23-52-107-122.deploy.akamaitechnologies.com (AkamaiGHost/22.7.1-d04eda59fc1d0839) (-)",
			},
			name: "Akamai",
		},
		{ headers: { server: "keycdn-engine" }, name: "KeyCDN" },
		{ headers: { server: "BunnyCDN-IL1-941" }, name: "Bunny CDN" },
		{ headers: { "cdn-pullzone": "876725" }, name: "Bunny CDN" },
		{
			headers: { "x-azure-ref": "20261129T200246Z-r1f6b7d6499jwkx5hC1CHIxpsg" },
			name: "Azure Front Door",
		},
		{ headers: { server: "Sucuri/Cloudproxy" }, name: "Sucuri" },
		{ headers: { "x-sucuri-id": "20017" }, name: "Sucuri" },
		{ headers: { "x-cdn": "Imperva" }, name: "Imperva" },
		{ headers: { "x-iinfo": "54-73997743-73997751 2NNN" }, name: "Imperva" },
	]) {
		const found = names(detect(page({ headers }), technologies));
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("Fastly and Varnish, from headers that list each cache or carry no version", () => {
	const fastly = names(
		detect(
			page({
				headers: {
					"x-served-by": "cache-chi-klot8100034-CHI, cache-chi-klot8100034-CHI",
					vary: "Accept-Encoding, Fastly-SSL",
				},
			}),
			technologies,
		),
	);
	assert.ok(fastly.includes("Fastly"), fastly.join(", "));
	const varnish = names(
		detect(page({ headers: { via: "1.1 varnish" } }), technologies),
	);
	assert.ok(varnish.includes("Varnish"), varnish.join(", "));
});

test("DDoS-Guard from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([{ name: "DDoS-Guard", page: { headers: { server: "ddos-guard" } } }]);
});

test("2 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Speed Kit",
			page: {
				resources: ["https://razer.app.baqend.com/v1/speedkit/install.js"],
			},
		},
		{
			name: "Tencent EdgeOne",
			page: { headers: { "eo-log-uuid": "7101822923117254892" } },
		},
	]);
});

test("NitroPack, from its plugin, its CDN and what it signs a page with", () => {
	finds([
		{
			name: "NitroPack",
			page: {
				resources: [
					"https://cdn-ildoljb.nitrocdn.com/abc/assets/images/optimized/logo.png",
				],
			},
		},
		{ name: "NitroPack", page: { headers: { "x-nitro-cache": "HIT" } } },
		{ name: "NitroPack", page: { meta: { generator: "NitroPack" } } },
	]);
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "JSPM",
			page: {
				resources: [
					"https://ga.jspm.io/npm:es-module-shims@1.10.0/dist/es-module-shims.js",
				],
			},
		},
		{
			name: "esm.sh",
			page: { resources: ["https://esm.sh/react@19.1.1/es2022/react.mjs"] },
		},
		{
			name: "RawGit",
			page: {
				resources: [
					"https://cdn.rawgit.com/noelboss/featherlight/1.4.1/release/featherlight.min.js",
				],
			},
		},
		{
			name: "RawGit",
			page: {
				resources: [
					"https://rawgit.com/kimmobrunfeldt/progressbar.js/master/dist/progressbar.min.js?ver=1.0.0",
				],
			},
		},
		{
			name: "CDN77",
			page: {
				resources: [
					"https://1014042311.rsc.cdn77.org/css/responsive/main.css?rg_assets_12.11.21.460",
				],
			},
		},
		{
			name: "Azion",
			page: {
				headers: { "x-azion-request-id": "30c79204a39b908a2a970a33762170c5" },
			},
		},
		{ name: "Azion", page: { headers: { "x-azion-edge-location": "MDW" } } },
		{ name: "MerlinCDN", page: { headers: { server: "MerlinCDN" } } },
		{
			name: "Alibaba Cloud CDN",
			page: { headers: { "ali-swift-global-savetime": "1797163195" } },
		},
		{
			name: "ShortPixel",
			page: {
				resources: [
					"https://cdn.shortpixel.ai/assets/js/bundles/spai-lib-bg.1.1.min.js?v=3.12.0",
				],
			},
		},
		{
			name: "ShortPixel",
			page: {
				resources: [
					"https://matomo.org/wp-content/plugins/shortpixel-adaptive-images/assets/js/ai-2.0.min.js",
				],
			},
		},
		{
			name: "Adobe Dynamic Media",
			page: {
				resources: [
					"https://s7d1.scene7.com/s7viewers/html5/js/VideoViewer.js",
				],
			},
		},
		{
			name: "Adobe Dynamic Media",
			page: {
				resources: [
					"https://workday.scene7.com/is/image/workday/logo-betterup-ink-1?fmt=webp-alpha",
				],
			},
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "JSPM",
			page: { resources: ["https://jspm.org/import-map/ga.jspm.io"] },
		},
		{
			name: "JSPM",
			page: { resources: ["https://example.com/npm:swiper@14.1.0/swiper.mjs"] },
		},
		{
			name: "esm.sh",
			page: { resources: ["https://example.com/esm.sh/react.mjs"] },
		},
		{ name: "esm.sh", page: { resources: ["https://esm.run/react"] } },
		{
			name: "RawGit",
			page: {
				resources: [
					"https://raw.githubusercontent.com/noelboss/featherlight/1.4.1/release/featherlight.min.js",
				],
			},
		},
		{
			name: "CDN77",
			page: {
				resources: [
					"https://1437953666.rsc.cdn77.org/publisher/00e35aa7-298e-11f0-885e-5d67cfa155de/truereachAdRender.js",
				],
			},
		},
		{
			name: "CDN77",
			page: { resources: ["https://www.cdn77.com/css/main.css"] },
		},
		{
			name: "Azion",
			page: { headers: { "x-request-id": "30c79204a39b908a2a970a33762170c5" } },
		},
		{ name: "Azion", page: { resources: ["https://www.azion.com/logo.svg"] } },
		{
			name: "MerlinCDN",
			page: {
				resources: ["https://arbimg1.mncdn.com/assets/dist/styles/home.css"],
			},
		},
		{ name: "MerlinCDN", page: { headers: { server: "Medianova" } } },
		{ name: "Alibaba Cloud CDN", page: { headers: { server: "Tengine" } } },
		{ name: "Alibaba Cloud CDN", page: { headers: { server: "ESA" } } },
		{
			name: "ShortPixel",
			page: { resources: ["https://shortpixel.com/img/logo.png"] },
		},
		{
			name: "ShortPixel",
			page: {
				resources: [
					"https://example.com/wp-content/plugins/other/shortpixel-adaptive-images.js",
				],
			},
		},
		{
			name: "Adobe Dynamic Media",
			page: { resources: ["https://example.com/is/image/workday/logo"] },
		},
		{
			name: "Adobe Dynamic Media",
			page: { resources: ["https://www.scene7.com/"] },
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

test("image libraries, from the files they serve", () => {
	finds([
		{
			name: "Amplience",
			page: {
				resources: ["https://cdn.media.amplience.net/i/hobbylobby/hl_logo"],
			},
		},
		{
			name: "Amplience",
			page: {
				resources: [
					"https://cdn.c1.amplience.net/c/gapprod/persado_script_04032024",
				],
			},
		},
		{
			name: "Cloudimage",
			page: {
				resources: [
					"https://heise.cloudimg.io/v7/_www-heise-de_/imgs/18/logo.png?q=90",
				],
			},
		},
		{
			name: "Widen",
			page: {
				resources: [
					"https://cengage.widen.net/content/tnp0n3va3h/webp/hero.webp?w=2048",
				],
			},
		},
		{
			name: "Frontify",
			page: {
				resources: [
					"https://cdn-assets-eu.frontify.com/s3/frontify-enterprise-files-eu/eyJvYXV0aCI6",
				],
			},
		},
		{
			name: "Sitecore Content Hub",
			page: {
				resources: [
					"https://tvg-p-001.sitecorecontenthub.cloud/api/public/content/ea9931-flag.webp",
				],
			},
		},
		{
			name: "Sitecore Content Hub",
			page: {
				resources: [
					"https://msu.edu/_next/image?url=https%3A%2F%2Fmsu-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2F231b2e9c",
				],
			},
		},
	]);
	// a file from the maker's own site, or another use of its name
	for (const { name, page: overrides } of [
		{
			name: "Amplience",
			page: { resources: ["https://amplience.com/logo.svg"] },
		},
		{
			name: "Cloudimage",
			page: { resources: ["https://www.cloudimage.io/logo.svg"] },
		},
		{
			name: "Cloudimage",
			page: {
				resources: [
					"https://agngnconpm.cloudimg.io/v7/https://example.com/_astro/_slug_json.CpO8XyCJ.css",
				],
			},
		},
		{
			name: "Widen",
			page: { resources: ["https://www.widen.com/hubfs/logo.svg"] },
		},
		{
			name: "Frontify",
			page: { resources: ["https://www.frontify.com/logo.svg"] },
		},
		{
			name: "Sitecore Content Hub",
			page: { resources: ["https://www.sitecore.com/logo.svg"] },
		},
	]) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(!found.includes(name), name);
	}
});
