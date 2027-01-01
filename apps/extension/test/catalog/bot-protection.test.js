import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("captchas, from the scripts they load", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://challenges.cloudflare.com/turnstile/v0/api.js",
					"https://www.google.com/recaptcha/api.js?render=explicit",
					"https://js.hcaptcha.com/1/api.js",
				],
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Cloudflare Turnstile",
		"hCaptcha",
		"reCAPTCHA",
	]);
});

test("hCaptcha's grecaptcha does not claim reCAPTCHA", () => {
	const found = names(
		detect(
			page({
				resources: ["https://js.hcaptcha.com/1/api.js"],
				js: { grecaptcha: true, "hcaptcha.render": true },
				dom: { ".g-recaptcha|": true },
			}),
			technologies,
		),
	);
	assert.deepEqual(found, ["hCaptcha"]);
});

test("FingerprintJS from its globals, and reCAPTCHA not from the frame ad tags open", () => {
	const on = (overrides) => names(detect(page(overrides), technologies));
	assert.ok(on({ jsPrefix: ["__fpjs_"] }).includes("FingerprintJS"));
	assert.ok(
		on({
			resources: ["https://www.google.com/recaptcha/api.js?render=explicit"],
		}).includes("reCAPTCHA"),
	);
	const ads = on({
		resources: ["https://www.google.com/recaptcha/api2/aframe"],
	});
	assert.ok(!ads.includes("reCAPTCHA"));
	assert.ok(!ads.includes("FingerprintJS"));
});

// a third batch from the same count of outside hosts
test("ClickCease, from their scripts and calls", () => {
	finds([
		{
			name: "ClickCease",
			page: { resources: ["https://www.clickcease.com/monitor/stat.js"] },
		},
	]);
});

test("ClickCease is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.clickcease.com/pricing/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("ClickCease"), found.join(", "));
});

test("Blockify, from its script tag and its fingerprint", () => {
	finds([
		{ name: "Blockify", page: { dom: { "#blockifyScriptTag|": true } } },
		{
			name: "Blockify",
			page: {
				resources: [
					"https://media.synctrack.io/megamind-fraud/blockify-fp/v3.8.6/sdk.js?key=fp_pk_1",
				],
			},
		},
	]);
});

test("another Shopify app whose folder is called main is not Blockify", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://cdn.shopify.com/extensions/01a28388-b515-7d06-a7f1-cb2d507c2942/main-12/assets/app-embed.js",
				],
				js: {},
			}),
			technologies,
		),
	);
	for (const name of ["Blockify"]) assert.ok(!found.includes(name), name);
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "Signifyd",
			page: {
				resources: [
					"https://cdn-scripts.signifyd.com/bigcommerce/script-tag.js",
				],
			},
		},
		{
			name: "Wyllo",
			page: { resources: ["https://services.nofraud.com/js/device.js"] },
		},
		{
			name: "Riskified",
			page: {
				resources: [
					"https://beacon.riskified.com/?shop=ankerus.myshopify.com&sid=",
				],
			},
		},
		{ name: "Riskified", page: { js: { RISKX: true } } },
		{ name: "Kount", page: { js: { kountSDK: true } } },
		{
			name: "TruValidate",
			page: { resources: ["https://mpsnare.iesnare.com/snare.js"] },
		},
		{
			name: "ThreatMetrix",
			page: { resources: ["https://h.online-metrix.net/fp/tags.js"] },
		},
		{ name: "ThreatMetrix", page: { js: { tmx_profiling_started: true } } },
		{
			name: "GeeTest",
			page: { resources: ["https://static.geetest.com/static/tools/gt.js"] },
		},
		{ name: "GeeTest", page: { js: { initGeetest: true } } },
		{
			name: "Alibaba Cloud CAPTCHA",
			page: {
				resources: [
					"https://o.alicdn.com/captcha-frontend/aliyunCaptcha/AliyunCaptcha.js",
				],
			},
		},
		{
			name: "Alibaba Cloud CAPTCHA",
			page: { resources: ["https://cf.aliyun.com/nocaptcha/initialize.jsonp"] },
		},
		{ name: "Cap", page: { js: { CAP_CUSTOM_WASM_URL: true } } },
		{ name: "Anubis", page: { headers: { "x-anubis-status": "" } } },
		{ name: "Anubis", page: { headers: { "x-anubis-action": "" } } },
		{
			name: "AWS WAF",
			page: {
				resources: [
					"https://9f76488e7024.edge.sdk.awswaf.com/9f76488e7024/82524d18385b/challenge.js",
				],
			},
		},
		{
			name: "AWS WAF",
			page: { headers: { "x-amzn-waf-action": "challenge" } },
		},
		{ name: "Qrator", page: { headers: { server: "QRATOR" } } },
		{ name: "Radware Bot Manager", page: { js: { __uzdbm_1: true } } },
		{
			name: "CHEQ",
			page: { resources: ["https://ob.cheqzone.com/clicktrue_invocation.js"] },
		},
		{
			name: "Servicepipe",
			page: {
				resources: [
					"https://zaedqkaxi8c1.servicepipe.tech/loaders/6c34d90b74c8b009bd23c3ba4fbf6aa6.js",
				],
			},
		},
		{
			name: "Botfaqtor",
			page: { resources: ["https://cdn.botfaqtor.ru/one.js"] },
		},
		{ name: "Spur", page: { resources: ["https://mcl.spur.us/d/mcl.js"] } },
		{ name: "BotD", page: { resources: ["https://openfpcdn.io/botd/v2"] } },
		{
			name: "ThumbmarkJS",
			page: { js: { "ThumbmarkJS.getFingerprint": true } },
		},
		{ name: "F5 Distributed Cloud", page: { headers: { server: "volt-adc" } } },
		{ name: "Myra", page: { headers: { server: "myracloud" } } },
		{ name: "BitNinja", page: { headers: { server: "BitNinja-WafPro" } } },
		{
			name: "DMCA.com",
			page: {
				resources: ["https://images.dmca.com/Badges/DMCABadgeHelper.min.js"],
			},
		},
		{
			name: "Feroot",
			page: {
				resources: [
					"https://pg.feroot.com/v1/bundle/c654a105-6e8f-43e7-911f-dc842f101d89",
				],
			},
		},
		{ name: "F5 WAF for BIG-IP", page: { js: { bobcmn: true } } },
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "Signifyd",
			page: {
				resources: [
					"https://example.com/cdn-scripts.signifyd.com/bigcommerce/script-tag.js",
				],
			},
		},
		{
			name: "Signifyd",
			page: { resources: ["https://www.signifyd.com/assets/app.js"] },
		},
		{
			name: "Wyllo",
			page: {
				resources: ["https://example.com/services.nofraud.com/js/device.js"],
			},
		},
		{ name: "Wyllo", page: { resources: ["https://wyllo.ai/assets/app.js"] } },
		{
			name: "Riskified",
			page: { resources: ["https://example.com/beacon.riskified.com/"] },
		},
		{
			name: "Riskified",
			page: { resources: ["https://www.riskified.com/assets/app.js"] },
		},
		{
			name: "Kount",
			page: { resources: ["https://www.equifax.com/assets/app.js"] },
		},
		{
			name: "TruValidate",
			page: { resources: ["https://example.com/mpsnare.iesnare.com/snare.js"] },
		},
		{
			name: "TruValidate",
			page: { resources: ["https://www.transunion.com/assets/app.js"] },
		},
		{
			name: "ThreatMetrix",
			page: {
				js: { tmx_profiling_started: true },
				resources: ["https://imgs.signifyd.com/fp/tags.js"],
			},
		},
		{
			name: "ThreatMetrix",
			page: {
				js: { tmx_profiling_started: true },
				resources: ["https://cdn-scripts.signifyd.com/api/script-tag.js"],
			},
		},
		{
			name: "ThreatMetrix",
			page: {
				resources: ["https://example.com/h.online-metrix.net/fp/tags.js"],
			},
		},
		{
			name: "ThreatMetrix",
			page: { resources: ["https://risk.lexisnexis.com/assets/app.js"] },
		},
		{
			name: "GeeTest",
			page: {
				resources: [
					"https://example.com/static.geetest.com/static/tools/gt.js",
				],
			},
		},
		{
			name: "GeeTest",
			page: { resources: ["https://www.geetest.com/assets/app.js"] },
		},
		{
			name: "Alibaba Cloud CAPTCHA",
			page: {
				resources: [
					"https://example.com/o.alicdn.com/captcha-frontend/aliyunCaptcha/AliyunCaptcha.js",
				],
			},
		},
		{
			name: "Alibaba Cloud CAPTCHA",
			page: { resources: ["https://www.alibabacloud.com/assets/app.js"] },
		},
		{
			name: "Cap",
			page: { resources: ["https://capjs.js.org/assets/app.js"] },
		},
		{ name: "Anubis", page: { headers: { "x-status": "PASS" } } },
		{
			name: "Anubis",
			page: { resources: ["https://anubis.techaro.lol/assets/app.js"] },
		},
		{
			name: "AWS WAF",
			page: {
				resources: [
					"https://example.com/9f76488e7024.edge.sdk.awswaf.com/9f76488e7024/82524d18385b/challenge.js",
				],
			},
		},
		{
			name: "AWS WAF",
			page: { resources: ["https://aws.amazon.com/assets/app.js"] },
		},
		{ name: "Qrator", page: { headers: { server: "nginx" } } },
		{
			name: "Qrator",
			page: { resources: ["https://qrator.net/assets/app.js"] },
		},
		{
			name: "Radware Bot Manager",
			page: { resources: ["https://www.radware.com/assets/app.js"] },
		},
		{ name: "CHEQ", page: { resources: ["https://obs.cheqzone.com/ct?id=1"] } },
		{
			name: "CHEQ",
			page: {
				resources: [
					"https://example.com/ob.cheqzone.com/clicktrue_invocation.js",
				],
			},
		},
		{ name: "CHEQ", page: { resources: ["https://cheq.ai/assets/app.js"] } },
		{
			name: "Servicepipe",
			page: {
				resources: [
					"https://example.com/zaedqkaxi8c1.servicepipe.tech/loaders/6c34d90b74c8b009bd23c3ba4fbf6aa6.js",
				],
			},
		},
		{
			name: "Servicepipe",
			page: { resources: ["https://servicepipe.ru/assets/app.js"] },
		},
		{
			name: "Botfaqtor",
			page: { resources: ["https://example.com/cdn.botfaqtor.ru/one.js"] },
		},
		{
			name: "Botfaqtor",
			page: { resources: ["https://botfaqtor.ru/assets/app.js"] },
		},
		{
			name: "Spur",
			page: { resources: ["https://example.com/mcl.spur.us/d/mcl.js"] },
		},
		{ name: "Spur", page: { resources: ["https://spur.us/assets/app.js"] } },
		{
			name: "BotD",
			page: { resources: ["https://openfpcdn.io/fingerprintjs/v4"] },
		},
		{
			name: "BotD",
			page: { resources: ["https://example.com/openfpcdn.io/botd/v2"] },
		},
		{ name: "BotD", page: { resources: ["https://github.com/assets/app.js"] } },
		{ name: "ThumbmarkJS", page: { js: { ThumbmarkJS: true } } },
		{
			name: "ThumbmarkJS",
			page: { resources: ["https://www.thumbmarkjs.com/assets/app.js"] },
		},
		{ name: "F5 Distributed Cloud", page: { headers: { server: "BigIP" } } },
		{
			name: "F5 Distributed Cloud",
			page: { resources: ["https://www.f5.com/assets/app.js"] },
		},
		{ name: "Myra", page: { headers: { server: "cloudflare" } } },
		{
			name: "Myra",
			page: { resources: ["https://www.myrasecurity.com/assets/app.js"] },
		},
		{ name: "BitNinja", page: { headers: { server: "nginx" } } },
		{
			name: "BitNinja",
			page: { resources: ["https://bitninja.com/assets/app.js"] },
		},
		{
			name: "DMCA.com",
			page: {
				resources: [
					"https://example.com/images.dmca.com/Badges/DMCABadgeHelper.min.js",
				],
			},
		},
		{
			name: "DMCA.com",
			page: { resources: ["https://www.dmca.com/assets/app.js"] },
		},
		{
			name: "Feroot",
			page: {
				resources: [
					"https://example.com/pg.feroot.com/v1/bundle/c654a105-6e8f-43e7-911f-dc842f101d89",
				],
			},
		},
		{
			name: "Feroot",
			page: { resources: ["https://www.feroot.com/assets/app.js"] },
		},
		{
			name: "F5 WAF for BIG-IP",
			page: { resources: ["https://www.f5.com/assets/app.js"] },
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

test("minFraud, from the script that tells devices apart", () => {
	finds([
		{
			name: "minFraud",
			page: { resources: ["https://device.maxmind.com/js/device.js"] },
		},
		{
			name: "minFraud",
			page: { resources: ["https://d-ipv6.mmapiws.com/ant_squire"] },
		},
	]);
	// a file from the maker's own site, or another use of its name
	for (const { name, page: overrides } of [
		{
			name: "minFraud",
			page: {
				resources: ["https://js.maxmind.com/js/apis/geoip2/v2.1/geoip2.js"],
			},
		},
	]) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(!found.includes(name), name);
	}
});
