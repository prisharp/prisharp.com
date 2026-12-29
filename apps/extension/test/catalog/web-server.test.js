import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { names, page, finds } from "../helpers.js";

test("ten hosts and servers, from the headers they send", () => {
	const found = (headers) => names(detect(page({ headers }), technologies));
	// headers as dnnsoftware.com, varnish-cache.org, litespeedtech.com,
	// orchardcore.net and a site on Hostinger send them
	assert.deepEqual(found({ server: "awselb/2.0" }), ["Amazon Web Services"]);
	assert.deepEqual(found({ "x-amz-apigw-id": "abc=" }), [
		"Amazon Web Services",
	]);
	assert.deepEqual(
		found({ via: "1.1 varnish (Varnish/6.0)", "x-varnish": "3964200" }),
		["Varnish 6.0"],
	);
	assert.deepEqual(found({ "x-varnish": "32770 3" }), ["Varnish"]);
	assert.deepEqual(found({ server: "LiteSpeed" }), ["LiteSpeed"]);
	assert.deepEqual(found({ server: "LiteSpeed/1.8.3 Open" }), [
		"LiteSpeed 1.8.3",
	]);
	assert.deepEqual(found({ "x-litespeed-cache": "hit" }), ["LiteSpeed"]);
	assert.deepEqual(found({ server: "Microsoft-IIS/10.0" }), ["IIS 10.0"]);
	assert.deepEqual(
		found({ server: "hcdn", "x-hcdn-request-id": "40e2b2bd-phx-edge12" }),
		["Hostinger"],
	);
});

test("look-alike headers claim none of the ten", () => {
	const found = (headers) => names(detect(page({ headers }), technologies));
	// Fastly's Varnish fork sends X-Varnish and a plain varnish Via
	assert.deepEqual(
		found({
			"x-fastly-request-id": "abc",
			"x-varnish": "123 456",
			via: "1.1 varnish",
		}),
		["Fastly"],
	);
	// a load balancer that only borrows the word, a request id any app sends
	assert.deepEqual(found({ server: "my-awselb-proxy" }), []);
	assert.deepEqual(found({ "x-amzn-requestid": "abc" }), []);
	assert.deepEqual(found({ server: "Microsoft-HTTPAPI/2.0" }), []);
	assert.deepEqual(found({ server: "hcdn-proxy" }), []);
	assert.deepEqual(found({ "x-varnish": "cached" }), []);
});

test("Caddy, from the server and proxy headers it sends", () => {
	const found = (headers) => names(detect(page({ headers }), technologies));
	// caddyserver.com, and zeabur.com behind it
	assert.deepEqual(found({ server: "Caddy" }), ["Caddy"]);
	assert.deepEqual(found({ via: "1.1 Caddy" }), ["Caddy"]);
	// a server or proxy that only has the word in another name
	assert.deepEqual(found({ server: "caddyshack" }), []);
	assert.deepEqual(found({ via: "1.1 Caddyshack-proxy" }), []);
});

test("2 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "OpenResty",
			version: "1.27.1.2",
			page: { headers: { server: "openresty/1.27.1.2" } },
		},
		{ name: "Tengine", page: { headers: { server: "Tengine" } } },
	]);
});

test("4 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Angie",
			version: "1.9.1",
			page: { headers: { server: "Angie/1.9.1" } },
		},
		{ name: "Kestrel", page: { headers: { server: "Kestrel" } } },
		{
			name: "Apache Traffic Server",
			version: "9.2.16",
			page: { headers: { server: "ATS/9.2.16" } },
		},
		{ name: "Kong", page: { headers: { "x-kong-proxy-latency": "26" } } },
	]);
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "Phusion Passenger",
			page: { headers: { "x-powered-by": "Phusion Passenger(R)" } },
		},
		{
			name: "Phusion Passenger",
			page: { headers: { "x-powered-by": "Phusion Passenger(R) 6.3.0" } },
		},
		{ name: "Apache APISIX", page: { headers: { server: "APISIX/3.17.0" } } },
		{ name: "Apache APISIX", page: { headers: { server: "APISIX" } } },
		{
			name: "Azure Application Gateway",
			page: { headers: { server: "Microsoft-Azure-Application-Gateway/v2" } },
		},
		{ name: "Gunicorn", page: { headers: { server: "gunicorn" } } },
		{ name: "Granian", page: { headers: { server: "granian" } } },
		{ name: "Akka HTTP", page: { headers: { server: "akka-http/10.2.1" } } },
		{ name: "Istio", page: { headers: { server: "istio-envoy" } } },
		{
			name: "Oracle Fusion Middleware",
			page: {
				headers: { "x-oracle-dms-ecid": "006OWvhF3T1Fw0KimTXvWJ0013vy000bPh" },
			},
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "Phusion Passenger",
			page: { headers: { "x-powered-by": "Express" } },
		},
		{ name: "Apache APISIX", page: { headers: { server: "Apache/2.4.62" } } },
		{
			name: "Azure Application Gateway",
			page: { headers: { server: "Microsoft-IIS/10.0" } },
		},
		{ name: "Gunicorn", page: { headers: { server: "uvicorn" } } },
		{ name: "Granian", page: { headers: { server: "gunicorn" } } },
		{ name: "Akka HTTP", page: { headers: { server: "pekko-http/1.0.1" } } },
		{ name: "Istio", page: { headers: { server: "envoy" } } },
		{
			name: "Oracle Fusion Middleware",
			page: {
				headers: { "x-request-id": "006OWvhF3T1Fw0KimTXvWJ0013vy000bPh" },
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
