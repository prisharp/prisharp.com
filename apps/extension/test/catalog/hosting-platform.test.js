import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { names, page, finds } from "../helpers.js";

test("GoDaddy, from its site builder's tag and CDN", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	assert.deepEqual(
		found({
			meta: {
				generator: "Starfield Technologies; Go Daddy Website Builder 8.0.0000",
			},
		}),
		["GoDaddy"],
	);
	assert.deepEqual(
		found({ resources: ["https://img1.wsimg.com/isteam/ip/abc/logo.png"] }),
		["GoDaddy"],
	);
	// a wsimg path on someone else's host is not GoDaddy's CDN
	assert.deepEqual(
		found({ resources: ["https://img1.wsimg.com.example.com/a.png"] }),
		[],
	);
});

test("GitHub Pages shows for the sites GitHub hosts, not github.com", () => {
	const headers = { server: "GitHub.com" };
	const found = (url) => names(detect(page({ url, headers }), technologies));
	assert.deepEqual(found("https://pages.github.io/docs/"), ["GitHub Pages"]);
	assert.deepEqual(found("https://mantine.dev/"), ["GitHub Pages"]);
	assert.deepEqual(found("https://github.com/"), []);
	assert.deepEqual(found("https://gist.github.com/x"), []);
});

test("hosts, from the headers they send", () => {
	for (const { headers, name } of [
		{ headers: { via: "1.1 vegur" }, name: "Heroku" },
		{ headers: { via: "2.0 heroku-router" }, name: "Heroku" },
		{ headers: { via: "1.1 spaces-router (616cf2ff3f21)" }, name: "Heroku" },
		{ headers: { "x-deno-trace-id": "0953fe7b" }, name: "Deno Deploy" },
		{ headers: { "x-platform-router": "lwdpat4ar5ou" }, name: "Platform.sh" },
		{ headers: { "x-kinsta-cache": "HIT" }, name: "Kinsta" },
		{ headers: { "x-railway-edge": "ord1" }, name: "Railway" },
	]) {
		const found = names(detect(page({ headers }), technologies));
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("WP Engine, Pantheon and Plesk, from the headers they send", () => {
	const found = (headers) => names(detect(page({ headers }), technologies));
	// as amnesty.org, wpengine.com, aclu.org, bdsps.org and plesk.com send them
	assert.deepEqual(found({ "x-powered-by": "WP Engine" }), ["WP Engine"]);
	assert.deepEqual(found({ "x-powered-by": "WP Engine Headless Platform" }), [
		"WP Engine",
	]);
	assert.deepEqual(
		found({ "x-pantheon-styx-hostname": "styx-us-a-766cdc7884-ftl7d" }),
		["Pantheon"],
	);
	assert.deepEqual(found({ "x-powered-by-plesk": "PleskWin" }), ["Plesk"]);
	assert.deepEqual(found({ "x-powered-by": "PHP/8.3.38\nPleskLin" }), [
		"PHP 8.3.38",
		"Plesk",
	]);
	// the words alone, elsewhere, are none of them
	assert.deepEqual(found({ "x-powered-by": "Not WP Engine" }), []);
	assert.deepEqual(found({ "x-powered-by": "MyPleskLinux" }), []);
	assert.deepEqual(found({ "x-styx-req-id": "eaae4131" }), []);
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "DigitalOcean Spaces",
			page: {
				resources: [
					"https://lastatic.ams3.cdn.digitaloceanspaces.com/2019/09/Zala_Latvija_300x250.png",
				],
			},
		},
		{
			name: "DigitalOcean Spaces",
			page: {
				resources: [
					"https://kefirgames-public.ams3.digitaloceanspaces.com/app/uploads/kefirgames_public/c9fafc05-6b21-4fef-8c22-150d329ea811.mp4",
				],
			},
		},
		{
			name: "Alibaba Cloud OSS",
			page: { headers: { "x-oss-request-id": "6B26B92CAA0DCC39374D0688" } },
		},
		{
			name: "Huawei Cloud OBS",
			page: {
				headers: { "x-obs-request-id": "000001A261ED8AC59415851CBE5EA35C" },
			},
		},
		{ name: "Ceph", page: { headers: { "x-rgw-object-type": "Normal" } } },
		{ name: "Pagely", page: { headers: { server: "Pagely-ARES/1.23.0" } } },
		{ name: "RunCloud", page: { headers: { "x-runcloud-cache": "HIT" } } },
		{ name: "RunCloud", page: { headers: { "x-runcache-type": "native" } } },
		{ name: "RunCloud", page: { headers: { server: "nginx-rc" } } },
		{
			name: "CyberPanel",
			page: { headers: { "x-powered-by": "CyberPanel-OLS/2.4.4" } },
		},
		{
			name: "Lagoon",
			page: { headers: { "x-lagoon": "nginx-5f7784d9fc-59hfs" } },
		},
		{ name: "Acquia", page: { headers: { "x-ah-environment": "prod" } } },
		{
			name: "WordPress.com",
			page: { headers: { "host-header": "WordPress.com" } },
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "DigitalOcean Spaces",
			page: {
				resources: [
					"https://tag29.ams3.cdn.digitaloceanspaces.com/wbscripts/ctx2gam.min.js",
				],
			},
		},
		{
			name: "DigitalOcean Spaces",
			page: {
				resources: [
					"https://metadata-static-files.sfo2.cdn.digitaloceanspaces.com/pixel/lp.js",
				],
			},
		},
		{
			name: "Alibaba Cloud OSS",
			page: {
				headers: { "x-obs-request-id": "000001A261ED8AC59415851CBE5EA35C" },
			},
		},
		{
			name: "Huawei Cloud OBS",
			page: { headers: { "x-oss-request-id": "6B26B92CAA0DCC39374D0688" } },
		},
		{ name: "Ceph", page: { headers: { "x-amz-request-id": "tx00000" } } },
		{ name: "Pagely", page: { headers: { server: "Pagelyzer/1.0" } } },
		{ name: "RunCloud", page: { headers: { server: "nginx" } } },
		{ name: "RunCloud", page: { headers: { "x-cache": "HIT" } } },
		{
			name: "CyberPanel",
			page: { headers: { "x-powered-by": "cPanel/11.0" } },
		},
		{
			name: "Lagoon",
			page: { headers: { "x-served-by": "nginx-5f7784d9fc-59hfs" } },
		},
		{ name: "Acquia", page: { headers: { "x-environment": "prod" } } },
		{
			name: "WordPress.com",
			page: { headers: { "host-header": "a9130478a60e5f9135f765b23f26593b" } },
		},
		{
			name: "WordPress.com",
			page: {
				headers: {
					"x-hacker": "Want root?  Visit join.a8c.com and mention this header.",
				},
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
