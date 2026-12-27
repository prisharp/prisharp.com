import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { compare, showsPage } from "../scripts/compare.mjs";

const month = (sites) =>
	new Map(
		Object.entries(sites).map(([host, [site, ...ids]]) => [
			host,
			{ site, ids },
		]),
	);

test("only a site's own page is compared, not an error or a block page", () => {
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
	// the words elsewhere on a page are the site's own
	assert.equal(
		showsPage({ status: 200, html: `${html}<p>Just a moment</p>` }),
		true,
	);
});

test("a site missing in one month moves no count", () => {
	const hosts = ["a.example", "b.example", "c.example"];
	const before = month({
		"a.example": ["a.example", "react"],
		"b.example": ["b.example", "react", "vue"],
	});
	const after = month({
		"a.example": ["a.example", "react", "nextjs"],
		"c.example": ["c.example", "react"],
	});
	assert.deepEqual(compare(hosts, before, after), {
		sites: 1,
		counts: { nextjs: [0, 1], react: [1, 1] },
	});
});

test("a site stays compared when its best placed address fails one month", () => {
	const hosts = ["short.example", "shop.example"];
	const before = month({
		"short.example": ["shop.example", "react"],
		"shop.example": ["shop.example", "react"],
	});
	const after = month({ "shop.example": ["shop.example", "react"] });
	const same = { sites: 1, counts: { react: [1, 1] } };
	assert.deepEqual(compare(hosts, before, after), same);
	assert.deepEqual(compare(hosts, after, before), same);
	assert.deepEqual(compare(hosts, before, before), same);
});

test("a site counts once when an address led to it in one month only", () => {
	const hosts = ["shop.example", "old.example"];
	const before = month({
		"shop.example": ["shop.example", "react"],
		"old.example": ["shop.example", "react"],
	});
	const after = month({
		"shop.example": ["shop.example", "react"],
		"old.example": ["old.example", "vue"],
	});
	assert.deepEqual(compare(hosts, before, after), {
		sites: 1,
		counts: { react: [1, 1] },
	});
});
