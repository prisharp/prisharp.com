// The collector runs inside a page, so it's tested in a real browser.

import assert from "node:assert/strict";
import { chromium } from "playwright";
import { test } from "vite-plus/test";
import { collect } from "extension/collect";
import { detect, probes } from "extension/detect";
import { technologies } from "extension/technologies";

test("a mark left on an element shows with the element's tag and nothing more", async () => {
	const browser = await chromium.launch();
	try {
		const page = await browser.newPage();
		await page.setContent("<head></head><body><p>Hello</p></body>");
		await page.evaluate(() => {
			document.head.__reactFiber$abc = {};
		});
		const { where } = await page.evaluate(collect, probes(technologies));
		const { match, after } = where.domKey["__reactFiber$"];
		assert.equal(match + after, "__reactFiber$abc on <head>");
	} finally {
		await browser.close();
	}
}, 30_000);

test("Webpack counts from the site's own global, not from an embedded script's", async () => {
	const browser = await chromium.launch();
	try {
		// what the popup says of Webpack on a page with these globals
		const webpack = async (globals) => {
			const page = await browser.newPage();
			await page.setContent("<p>Hello</p>");
			await page.evaluate((names) => {
				for (const name of names) window[name] = [];
			}, globals);
			const read = await page.evaluate(collect, probes(technologies));
			await page.close();
			return detect(read, technologies).find(({ id }) => id === "webpack");
		};
		assert.equal(await webpack(["webpackChunkStripeJSouter"]), undefined);
		assert.equal(await webpack(["webpackChunk:NRBA-1.324.1.PROD"]), undefined);
		const both = await webpack([
			"webpackChunkStripeJSouter",
			"webpackChunk_N_E",
		]);
		assert.equal(both.evidence[0].where.match, "webpackChunk_N_E");
		// a name that only starts like an embedded script's is the site's own
		assert.ok(await webpack(["webpackChunktagmanager"]));
	} finally {
		await browser.close();
	}
}, 30_000);
