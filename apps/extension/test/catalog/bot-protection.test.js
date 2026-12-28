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
