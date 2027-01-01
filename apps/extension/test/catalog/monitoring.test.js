import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect, probes } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("monitoring tools, from their agents", () => {
	finds([
		{
			name: "TrackJS",
			version: "3.10.4",
			page: { js: { "TrackJS.version": "3.10.4" } },
		},
		{
			name: "TrackJS",
			page: { resources: ["https://cdn.trackjs.com/agent/v3/latest/t.js"] },
		},
		{ name: "Raygun", page: { js: { rg4js: true } } },
		{
			name: "Raygun",
			page: { resources: ["https://cdn.raygun.io/raygun4js/raygun.min.js"] },
		},
		{ name: "Honeybadger", page: { js: { "Honeybadger.notify": true } } },
		{
			name: "Honeybadger",
			page: {
				resources: ["https://js.honeybadger.io/v6.10/honeybadger.min.js"],
			},
		},
		{ name: "Dynatrace", page: { js: { "dtrum.enable": true } } },
		{
			name: "Dynatrace",
			page: {
				resources: [
					"https://shop.example.com/ruxitagentjs_ICA7NVfqrux_10349261020121938.js",
				],
			},
		},
		{ name: "SpeedCurve", page: { js: { LUX_ae: true } } },
		{
			name: "SpeedCurve",
			page: { resources: ["https://cdn.speedcurve.com/js/lux.js?id=123"] },
		},
		{ name: "Grafana Faro", page: { js: { "faro.api": true } } },
		{
			name: "Grafana Faro",
			page: {
				resources: [
					"https://faro-collector-prod-us-central-0.grafana.net/collect/aba60c55",
				],
			},
		},
		{ name: "OpenReplay", page: { js: { __OPENREPLAY__: true } } },
		{
			name: "OpenReplay",
			page: { resources: ["https://api.openreplay.com/ingest/v1/web/start"] },
		},
		{
			name: "Elastic APM",
			page: { js: { "elasticApm.serviceFactory": true } },
		},
		{
			name: "Elastic APM",
			page: {
				resources: [
					"https://unpkg.com/@elastic/apm-rum@5/dist/bundles/elastic-apm-rum.umd.min.js",
				],
			},
		},
	]);
});

test("Airbrake, from its notifier and where it sends errors", () => {
	finds([
		{ name: "Airbrake", page: { js: { "Airbrake.Notifier": true } } },
		{
			name: "Airbrake",
			page: { resources: ["https://cdn.jsdelivr.net/npm/@airbrake/browser"] },
		},
		{
			name: "Airbrake",
			page: {
				resources: [
					"https://api.airbrake.io/api/v3/projects/123/notices?key=abc",
				],
			},
		},
	]);
	const found = names(
		detect(
			page({ resources: ["https://www.airbrake.io/pricing"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Airbrake"));
});

test("Pingdom RUM, from its script and the version its beacon sends", () => {
	finds([
		{
			name: "Pingdom RUM",
			page: { resources: ["https://rum-static.pingdom.net/prum.min.js"] },
		},
		{
			name: "Pingdom RUM",
			page: {
				resources: [
					"https://rum-static.pingdom.net/pa-5b345aa40053dd00160000b1.js",
				],
			},
		},
		{
			name: "Pingdom RUM",
			version: "1.4.1",
			page: {
				resources: [
					"https://rum-collector-2.pingdom.net/img/beacon.gif?id=5251d805abe53dd14b000000&s=nt&rV=0&v=1.4.1",
				],
			},
		},
	]);
	const found = names(
		detect(
			page({
				resources: [
					"https://www.pingdom.com/wp-content/themes/pingdom/js/main.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.some((name) => name.startsWith("Pingdom RUM")));
});

test("Bugsnag, from its client and where it sends sessions", () => {
	finds([
		{
			name: "Bugsnag",
			version: "9.1.0",
			page: { js: { "Bugsnag._client._notifier.version": "9.1.0" } },
		},
		{ name: "Bugsnag", page: { js: { "Bugsnag.notifyException": true } } },
		{
			name: "Bugsnag",
			page: { resources: ["https://sessions.bugsnag.com/"] },
		},
		{
			name: "Bugsnag",
			page: {
				resources: ["https://d2wy8f7a9ursnm.cloudfront.net/bugsnag-3.min.js"],
			},
		},
		{
			name: "Bugsnag",
			page: {
				resources: [
					"https://assets-production.dnsimple.com/assets/@bugsnag--js-fb6d35fd.js",
				],
			},
		},
	]);
	const found = names(
		detect(
			page({
				resources: ["https://www.bugsnag.com/blog/"],
				js: { Bugsnag: true },
			}),
			technologies,
		),
	);
	assert.ok(!found.some((name) => name.startsWith("Bugsnag")));
});

test("Rollbar, from its snippet and the versioned script it loads", () => {
	finds([
		{ name: "Rollbar", page: { js: { "_rollbarConfig.accessToken": "abc" } } },
		{
			name: "Rollbar",
			version: "4.1.0",
			page: {
				resources: [
					"https://cdn.rollbar.com/rollbarjs/refs/tags/v4.1.0/rollbar.min.js",
				],
			},
		},
		{
			name: "Rollbar",
			page: { resources: ["https://api.rollbar.com/api/1/item/"] },
		},
	]);
	// a scrollbar, or a site's own file named after Rollbar, is not Rollbar
	const found = names(
		detect(
			page({
				resources: [
					"https://example.com/js/perfect-scrollbar.min.js",
					"https://example.com/js/scrollbar.js",
					"https://www.wyze.com/cdn/shop/t/766/assets/custom-rollbar-min.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.some((name) => name.startsWith("Rollbar")));
});

test("Zipkin, Datadog Logs and Boomerang's loader", () => {
	finds([
		{
			name: "Zipkin",
			page: { headers: { "x-b3-traceid": "3570d98c5a52ef8e1a0536329305c425" } },
		},
		{
			name: "Zipkin",
			page: {
				resources: [
					"https://www.nike.com/static/experience/shop-components/public/npm.zipkin.chunk.2e78cb.js",
				],
			},
		},
		{
			name: "Datadog",
			version: "6.7.0",
			page: { js: { "DD_LOGS.version": "6.7.0" } },
		},
		{ name: "Boomerang", page: { js: { BOOMR_mq: true } } },
	]);
});

test("Zipkin is not found from another trace header or a file named after it", () => {
	const found = names(
		detect(
			page({
				headers: { "x-b3-traceid": "not-a-trace", "x-trace-id": "abc" },
				resources: ["https://example.com/blog/zipkin-vs-jaeger.html"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Zipkin"), found.join(", "));
});

test("Application Insights from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Application Insights",
			page: { js: { "appInsights.startTrackEvent": true } },
		},
	]);
});

test("2 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{ name: "Coralogix", page: { js: { "CoralogixRum.captureError": true } } },
		{
			name: "Statuspage",
			page: {
				resources: ["https://ntqy1wz94gjv.statuspage.io/api/v2/status.json"],
			},
		},
	]);
});

test("3 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "AEM Operational Telemetry",
			page: {
				resources: [
					"https://rum.hlx.page/.rum/@adobe/helix-rum-js@%5E2/dist/micro.js",
				],
			},
		},
		{
			name: "Catchpoint",
			page: {
				resources: ["https://g.3gl.net/jp/7822/latest/InitialLoadScript.js"],
			},
		},
		{
			name: "Request Metrics",
			page: {
				resources: ["https://cdn.requestmetrics.com/agent/current/rm.js"],
			},
		},
	]);
});

test("new signals for monitoring already in the catalog, from the crawl of the top 10,000 sites", () => {
	finds([
		{
			name: "Sentry",
			page: {
				resources: [
					"https://js.sentry-cdn.com/e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6.min.js",
				],
			},
		},
		{ name: "Sentry", page: { js: { "Raven.config": true } } },
		{
			name: "Dynatrace",
			page: {
				resources: [
					"https://js-cdn.dynatrace.com/jstag/17b2a0b4f2e/bf12345abc/4a7c9e_complete.js",
				],
			},
		},
	]);
});

test("Better Stack, from its script, or its settings when a site serves the script itself", () => {
	finds([
		{
			name: "Better Stack",
			page: {
				resources: ["https://betterstack.net/b.js?t=xxvgKyWpiE8RyAbkqRqNFugH"],
			},
		},
		{ name: "Better Stack", page: { js: { "betterstack._config": true } } },
	]);
});

test("another company's script that logs to Better Stack is not it", () => {
	const found = names(
		detect(
			page({
				resources: ["https://cdn.servg1.net/ob.js"],
				script: {
					'fetch("https://s1488013.eu-nbg-2.betterstackdata.com")': true,
				},
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Better Stack"), found.join(", "));
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{ name: "Slardar", page: { js: { __SLARDAR_REGISTRY__: true } } },
		{
			name: "Tencent Cloud RUM",
			page: { js: { "Aegis.installedPlugins": true } },
		},
		{
			name: "Tencent Cloud RUM",
			page: {
				resources: ["https://tam.cdn-go.cn/aegis-sdk/latest/aegis.min.js"],
			},
		},
		{
			name: "DebugBear",
			page: { resources: ["https://cdn.debugbear.com/KeiOiCJywCVj.js"] },
		},
		{
			name: "Instana",
			page: { resources: ["https://eum.instana.io/1.8.1/eum.min.js"] },
		},
		{
			name: "Site24x7",
			page: {
				resources: [
					"https://static.site24x7rum.com/beacon/site24x7rum-min.js?appKey=25afee61a44382a3d1c1150ee72e96fb",
				],
			},
		},
		{
			name: "Noibu",
			page: { resources: ["https://cdn.noibu.com/core-collect.js"] },
		},
		{
			name: "Noibu",
			page: { resources: ["https://cdn.noibu.com/collect-core.js"] },
		},
		{ name: "Amazon CloudWatch RUM", page: { js: { AwsRumClient: true } } },
		{
			name: "Amazon CloudWatch RUM",
			page: {
				resources: ["https://client.rum.us-east-1.amazonaws.com/1.13.6/cwr.js"],
			},
		},
		{
			name: "Blackfire",
			page: {
				resources: [
					"https://admin-pipeline.upsun-us-4.observability-pipeline.blackfire.io/js/probe.js",
				],
			},
		},
		{
			name: "Blackfire",
			page: {
				resources: [
					"https://admin-pipeline.blackfire-eu.observability-pipeline.blackfire.io/js/probe.js",
				],
			},
		},
		{
			name: "Usersnap",
			page: {
				resources: [
					"https://widget.usersnap.com/global/load/c459e901-629d-40c0-8e0f-ac7766bdb46d?onload=onUsersnapLoad",
				],
			},
		},
		{ name: "Usersnap", page: { js: { onUsersnapLoad: true } } },
		{
			name: "BugHerd",
			page: {
				resources: [
					"https://www.bugherd.com/sidebarv2.js?apikey=jlzovsobmzhjjjiyub7slg",
				],
			},
		},
		{
			name: "Userback",
			page: { resources: ["https://static.userback.io/widget/v1.js"] },
		},
		{
			name: "PerfOps",
			page: { resources: ["https://cdn.perfops.net/rom3/rom3.min.js"] },
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{ name: "Slardar", page: { js: { Slardar: true } } },
		{
			name: "Tencent Cloud RUM",
			page: { resources: ["https://example.com/js/aegis.min.js"] },
		},
		{ name: "Tencent Cloud RUM", page: { js: { Aegis: true } } },
		{
			name: "DebugBear",
			page: { resources: ["https://www.debugbear.com/js/rum.js"] },
		},
		{
			name: "Instana",
			page: {
				resources: [
					"https://instana.io/assets/49840/dist/js/libs/stack.min.js",
				],
			},
		},
		{
			name: "Site24x7",
			page: { resources: ["https://www.site24x7.com/beacon.js"] },
		},
		{
			name: "Noibu",
			page: { resources: ["https://www.noibu.com/js/collect.js"] },
		},
		{
			name: "Amazon CloudWatch RUM",
			page: {
				resources: [
					"https://dataplane.rum.us-east-1.amazonaws.com/appmonitors/1",
				],
			},
		},
		{ name: "Amazon CloudWatch RUM", page: { js: { cwr: true } } },
		{
			name: "Blackfire",
			page: { resources: ["https://www.blackfire.io/js/probe.js"] },
		},
		{
			name: "Usersnap",
			page: { resources: ["https://usersnap.com/load/main.js"] },
		},
		{ name: "Usersnap", page: { js: { usersnap: true } } },
		{
			name: "BugHerd",
			page: { resources: ["https://bugherd.com/js/sidebar.js"] },
		},
		{
			name: "Userback",
			page: { resources: ["https://userback.io/widget.js"] },
		},
		{
			name: "PerfOps",
			page: { resources: ["https://perfops.net/js/rom3.min.js"] },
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

test("monitoring services, from where the page sends what it measures", () => {
	finds([
		{
			name: "Conviva",
			version: "4.7.2",
			page: { js: { "Conviva.Constants.version": "4.7.2" } },
		},
		{
			name: "Conviva",
			page: { resources: ["https://ipv4.cws.conviva.com/0/wsg"] },
		},
		{
			name: "Conviva",
			page: {
				resources: [
					"https://rcg.conviva.com/js/1ff98d3f0df77fc9/2.2.1/remote_config.json",
				],
			},
		},
		{
			name: "Dash0",
			page: { resources: ["https://ingress.eu-west-1.aws.dash0.com/v1/logs"] },
		},
		{
			name: "Dash0",
			version: "0.36.0",
			page: {
				resources: [
					"https://unpkg.com/@dash0/sdk-web@0.36.0/dist/dash0.iife.js",
				],
			},
		},
		{
			name: "Splunk RUM",
			page: {
				resources: [
					"https://rum-ingest.us1.signalfx.com/v1/rum?auth=uIqpOTqDK1S7dPiUJ8xVsg",
				],
			},
		},
		{
			name: "Report URI",
			page: { resources: ["https://nrdc.report-uri.com/r/d/csp/wizard"] },
		},
		{
			name: "Report URI",
			page: {
				headers: {
					"content-security-policy-report-only":
						"default-src https:; report-uri https://semyschneiderweb.report-uri.com/r/t/csp/reportOnly",
				},
			},
		},
		{
			name: "Loggly",
			page: {
				resources: [
					"https://cloudfront.loggly.com/js/loggly.tracker-latest.min.js",
				],
			},
		},
		{
			name: "Loggly",
			page: {
				resources: [
					"https://logs-01.loggly.com/inputs/7cabc394-8e60/tag/widgetLog/1*1.gif",
				],
			},
		},
		{
			name: "Yottaa",
			page: { resources: ["https://qoe-1.yottaa.net/log-nt/event"] },
		},
		{
			name: "Yottaa",
			page: {
				resources: ["https://rapid-cdn.yottaa.com/rapid/lib/LFcI9WM9Pm4GNQ.js"],
			},
		},
	]);
	// a file from the maker's own site, or another use of its name
	for (const { name, page: overrides } of [
		{
			name: "Conviva",
			page: {
				resources: [
					"https://www.conviva.com/wp-content/themes/conviva2025/dist/js/app.js",
				],
			},
		},
		{ name: "Dash0", page: { resources: ["https://www.dash0.com/logo.svg"] } },
		{
			name: "Splunk RUM",
			page: {
				resources: ["https://www.splunk.com/content/dam/splunk2/logo.svg"],
			},
		},
		{
			name: "Report URI",
			page: {
				headers: {
					"content-security-policy": "default-src https:; report-uri /csp",
				},
			},
		},
		{
			name: "Loggly",
			page: {
				resources: ["https://www.loggly.com/wp-content/uploads/logo.svg"],
			},
		},
		{
			name: "Yottaa",
			page: {
				resources: ["https://www.yottaa.com/wp-content/uploads/logo.svg"],
			},
		},
	]) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(!found.includes(name), name);
	}
});

test("Sentry doesn't count when only a service the site loads carries it", () => {
	const { signals, unless } = technologies.find(({ id }) => id === "sentry");
	const [{ key, only }] = probes([
		{ id: "sentry", signals: [], unless },
	]).script;
	const js = { __SENTRY__: true };
	const sentry = (script) =>
		names(detect(page({ js, script }), technologies)).includes("Sentry");
	assert.ok(signals.length);
	assert.equal(sentry({}), true);
	assert.equal(sentry({ [key]: true }), false);
	const theirs = new RegExp(only);
	for (const url of [
		"https://fast.wistia.com/assets/external/E-v1.js",
		"https://hcaptcha.com/1/api.js",
		"https://browser.sentry-cdn.com/9.6.1/bundle.min.js",
	])
		assert.match(url, theirs);
	for (const url of [
		"https://browser.sentry-cdn.com/7.120.3/bundle.tracing.es5.min.js",
		"https://bordeaux.futurecdn.net/bordeaux.js",
		"https://example.com/hcaptcha.com/app.js",
	])
		assert.doesNotMatch(url, theirs);
});
