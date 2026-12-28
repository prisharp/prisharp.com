import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { passing, showsPage } from "../scripts/answer.mjs";

test("only a site's own page is counted, not an error or a block page", () => {
	const html = "<title>Shop</title>";
	assert.equal(showsPage({ status: 200, html }), true);
	assert.equal(showsPage({ error: "took over 60 seconds" }), false);
	assert.equal(showsPage({ status: 403, html }), false);
	assert.equal(
		showsPage({ status: 502, html: "upstream request failed" }),
		false,
	);
	assert.equal(
		showsPage({ status: 200, html: "<title>One moment, please...</title>" }),
		false,
	);
	for (const title of [
		"Checking your browser - reCAPTCHA",
		"Captcha",
		"Let's confirm you are human",
		"Let us know you're not a robot - Shop",
	])
		assert.equal(
			showsPage({ status: 200, html: `<title>${title}</title>` }),
			false,
			title,
		);
	assert.equal(
		showsPage({ status: 200, html: "<title>Captcha solutions</title>" }),
		true,
	);
	// the words elsewhere on a page are the site's own
	assert.equal(
		showsPage({ status: 200, html: `${html}<p>Just a moment</p>` }),
		true,
	);
});

test("a failure that may pass is tried again, a refusal is not", () => {
	assert.deepEqual([200, 403, 404, 429, 502, 503].map(passing), [
		false,
		false,
		false,
		true,
		true,
		true,
	]);
});
