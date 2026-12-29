import assert from "node:assert/strict";
import {
	mkdirSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, test } from "vite-plus/test";
import {
	asMonth,
	everySite,
	finished,
	folder,
	months,
	newest,
	nextPiece,
	packed,
	saved,
	settled,
	thisMonth,
	whole,
} from "../scripts/months.mjs";

const SITES = ["a.example", "b.example"];
let pages;
beforeEach(() => {
	pages = `${mkdtempSync(join(tmpdir(), "months-"))}/`;
});
afterEach(() => rmSync(pages, { recursive: true, force: true }));

const visit = (month, ...hosts) => {
	mkdirSync(folder(month, pages), { recursive: true });
	for (const host of hosts)
		writeFileSync(`${folder(month, pages)}${host}.json.gz`, month);
};

test("a site visited in two months is saved in both", () => {
	visit("2026-12", "a.example", "b.example");
	visit("2027-01", "a.example");
	assert.deepEqual(months(pages), ["2026-12", "2027-01"]);
	assert.deepEqual(saved("2026-12", pages), SITES);
	assert.deepEqual(saved("2027-01", pages), ["a.example"]);
	assert.deepEqual(saved("2027-02", pages), []);
});

test("a month still being crawled is never the one read", () => {
	assert.throws(() => newest(SITES, pages), /crawl:restore/);
	visit("2026-12", ...SITES);
	visit("2027-01", "a.example");
	assert.equal(newest(SITES, pages), "2026-12");
	visit("2027-01", "b.example");
	assert.equal(newest(SITES, pages), "2027-01");
	assert.deepEqual(finished(SITES, pages), ["2026-12", "2027-01"]);
});

test("a site that failed is over only after its second try", () => {
	assert.equal(settled({ html: "" }), true);
	assert.equal(settled({ error: "took over 60 seconds" }), false);
	assert.equal(settled({ error: "took over 60 seconds", again: true }), true);
});

test("a month is written as a year and a month", () => {
	assert.equal(asMonth("2027-01"), "2027-01");
	for (const text of ["2027-13", "2027-1", "../2027-01", ""])
		assert.throws(() => asMonth(text), /is not a month/);
	assert.equal(thisMonth(new Date("2027-01-31T23:59:00Z")), "2027-01");
});

test("the pieces packed before the months were kept apart are December's", () => {
	const pieces = {
		"0001.tar.xz": ["a.example"],
		"0002.tar.xz": ["b.example"],
	};
	assert.deepEqual([...packed(pieces, "2026-12")], SITES);
	// kept in December, and not yet in January
	assert.equal(packed(pieces, "2027-01").size, 0);
	assert.equal(nextPiece(pieces, "2026-12"), "0003.tar.xz");
	assert.equal(nextPiece(pieces, "2027-01"), "2027-01/0001.tar.xz");
	pieces["2027-01/0001.tar.xz"] = ["a.example"];
	assert.equal(nextPiece(pieces, "2027-01"), "2027-01/0002.tar.xz");
	assert.equal(nextPiece(pieces, "2026-12"), "0003.tar.xz");
	assert.deepEqual(whole(pieces, SITES), ["2026-12"]);
});

test("the place of a site left out is no site to visit", () => {
	const sites = everySite();
	assert.ok(sites.every((host) => typeof host === "string"));
	const list = JSON.parse(
		readFileSync(new URL("../crawl/sites.json", import.meta.url), "utf8"),
	).sites;
	assert.equal(list.length, 10_000);
	assert.ok(list.includes(null));
});
