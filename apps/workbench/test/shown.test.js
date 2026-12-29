import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import {
	leaveOut,
	once,
	shown,
	siteOf,
	written,
	writtenResults,
} from "../scripts/shown.mjs";
import { everySite } from "../scripts/months.mjs";

const page = (url, html = "") => ({ host: "list.example", url, html });

test("a saved page belongs to the site it ended at", () => {
	assert.equal(siteOf(page("https://www.shop.example/en")), "shop.example");
	assert.equal(siteOf({ host: "shop.example" }), "shop.example");
});

test("adult, betting and piracy sites are told by address, words or label", () => {
	for (const url of [
		"https://freeporn.example/",
		"https://jav.example/",
		"https://bet123.example/",
		"https://online-casino.example/",
		"https://example.bet/",
		"https://ja.javexample.example/",
		"https://bokep.example/",
		"https://steamrip.example/",
		"https://libgen.example/",
	])
		assert.equal(leaveOut(page(url)), true, url);
	const site = "https://site.example/";
	for (const title of ["Free sex videos", "افلام سكس", "免費高清AV在線看"])
		assert.equal(leaveOut(page(site, `<title>${title}</title>`)), true, title);
	assert.equal(
		leaveOut(page(site, '<meta name="rating" content="adult">')),
		true,
	);
	assert.equal(
		leaveOut(
			page(site, "<meta content='RTA-5042-1996-1400-1577-RTA' name='rating'>"),
		),
		true,
	);
	assert.equal(
		leaveOut(
			page(site, '<meta name="description" content="Sports betting odds">'),
		),
		true,
	);
});

test("a site whose name only looks like one is kept", () => {
	for (const url of [
		"https://jeuxvideo.com/",
		"https://diabetes.org/",
		"https://essex.ac.uk/",
		"https://java.com/",
		"https://alphabet.com/",
		"https://tibet.net/",
		"https://sussex.ac.uk/",
		"https://dnsexit.com/",
		"https://judicial.example/",
		"https://zynga.com/",
		"https://jwplayer.com/",
		"https://tutor.com/",
	])
		assert.equal(leaveOut(page(url, "<title>Welcome</title>")), false, url);
});

test("several addresses of one site count once, in the best place", () => {
	const sites = new Map([
		["b.example", { site: "b.example", ids: ["react"] }],
		["old.example", { site: "b.example", ids: [] }],
		["c.example", { site: "c.example", ids: ["lit", "react"] }],
	]);
	const list = once(
		["gone.example", "b.example", "old.example", "c.example"],
		sites,
	);
	assert.deepEqual(
		list.map(({ site, rank }) => [site, rank]),
		[
			["b.example", 2],
			["c.example", 4],
		],
	);
	assert.deepEqual(shown(list), {
		technologies: ["lit", "react"],
		sites: [
			["b.example", "example", 2, [1]],
			["c.example", "example", 4, [0, 1]],
		],
	});
});

test("the file has a site to a line, and reads back the same", () => {
	const data = {
		technologies: ["lit"],
		sites: [["a.example", "example", 1, [0]]],
	};
	assert.deepEqual(JSON.parse(written(data)), data);
	assert.equal(written(data).split("\n").length, 4);
});

test("a month's results hold each site's day and versions, a site to a line", () => {
	const text = writtenResults({
		sites: [
			{
				site: "a.example",
				rank: 3,
				date: "2026-12-13",
				ids: ["react", "next"],
				versions: { next: "15.1.0" },
			},
			{
				site: "b.example",
				rank: 4,
				date: "2026-12-13",
				ids: ["react"],
				versions: {},
			},
		],
		sample: [],
	});
	assert.deepEqual(JSON.parse(text), {
		technologies: ["next", "react"],
		sites: [
			["a.example", 3, "2026-12-13", [[0, "15.1.0"], [1]]],
			["b.example", 4, "2026-12-13", [[1]]],
		],
		sample: [],
	});
	assert.equal(text.split("\n").length, 7);
});

test("no site of the lists is one its address says to leave out", () => {
	assert.deepEqual(
		everySite().filter((host) => leaveOut({ host })),
		[],
	);
});

test("the sites after one left out keep their place", () => {
	const shows = (site) => [site, { site, ids: [] }];
	const sites = new Map([shows("a.example"), shows("b.example")]);
	assert.deepEqual(
		once(["a.example", null, "b.example"], sites).map((site) => site.rank),
		[1, 3],
	);
});
