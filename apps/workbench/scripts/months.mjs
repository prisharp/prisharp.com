// The months of the saved crawl. The same sites are visited every month, so
// each month's pages are kept apart, in a folder named after it: 2026-12.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

/** Where the saved pages are, a folder to a month. */
export const PAGES = fileURLToPath(
	new URL("../node_modules/.cache/crawl/", import.meta.url),
);
/** The first month, whose packed pieces were named before there were others. */
export const FIRST = "2026-12";

const MONTH = /^\d{4}-(?:0[1-9]|1[0-2])$/;

/** The month a crawl started now is saved under, in UTC as the pages' dates are. */
export const thisMonth = (now = new Date()) => now.toISOString().slice(0, 7);

/** A month as given to --month, or an error that says how to write one. */
export function asMonth(text) {
	if (!MONTH.test(text)) {
		throw new Error(`"${text}" is not a month: write it as ${FIRST}.`);
	}
	return text;
}

export const folder = (month, pages = PAGES) => `${pages}${month}/`;

/** Every month with a folder of saved pages, oldest first. */
export const months = (pages = PAGES) =>
	existsSync(pages)
		? readdirSync(pages)
				.filter((name) => MONTH.test(name))
				.sort()
		: [];

/** The sites saved in a month, those that opened and those that didn't. */
export const saved = (month, pages = PAGES) =>
	existsSync(folder(month, pages))
		? readdirSync(folder(month, pages))
				.filter((name) => name.endsWith(".json.gz"))
				.map((name) => name.slice(0, -".json.gz".length))
				.sort()
		: [];

/**
 * Whether a site's visit is over: it opened, or it failed a second time too. One
 * that failed once waits for `pnpm crawl --retry`, and isn't packed before it,
 * as a packed site is not packed again.
 */
export const settled = (record) => !record.error || record.again === true;

/**
 * Every site a full month has visited: both lists in crawl/, less the places
 * whose site is left out, which hold `null`.
 */
export const everySite = () =>
	["sites", "sample"].flatMap((list) =>
		JSON.parse(
			readFileSync(new URL(`../crawl/${list}.json`, import.meta.url), "utf8"),
		).sites.filter(Boolean),
	);

/**
 * The months in which every site was visited, oldest first. A month still being
 * crawled is left out, as its counts would be of a part of the sites.
 */
export function finished(sites = everySite(), pages = PAGES) {
	return months(pages).filter((month) => {
		const here = new Set(saved(month, pages));
		return sites.every((host) => here.has(host));
	});
}

/** The month to read when none is named: the newest finished one. */
export function newest(sites, pages) {
	const month = finished(sites, pages).at(-1);
	if (!month) {
		throw new Error(
			"No finished month is saved here: run pnpm crawl:restore, or name one with --month.",
		);
	}
	return month;
}

/** The month a packed piece holds: 2027-01/0001.tar.xz, or 0001.tar.xz for the first. */
export const monthOfPiece = (name) =>
	name.includes("/") ? name.split("/")[0] : FIRST;

/** The sites already packed for a month, from pieces.json. */
export const packed = (pieces, month) =>
	new Set(
		Object.entries(pieces)
			.filter(([name]) => monthOfPiece(name) === month)
			.flatMap(([, hosts]) => hosts),
	);

/**
 * The months packed whole, oldest first. One kept half way through its crawl is
 * left out until the rest of its sites are.
 */
export function whole(pieces, sites = everySite()) {
	const kept = new Set(Object.keys(pieces).map(monthOfPiece));
	return [...kept]
		.filter((month) => {
			const hosts = packed(pieces, month);
			return sites.every((host) => hosts.has(host));
		})
		.sort((a, b) => (a < b ? -1 : 1));
}

/** The name of a month's next piece. */
export function nextPiece(pieces, month) {
	const count = Object.keys(pieces).filter(
		(name) => monthOfPiece(name) === month,
	).length;
	const file = `${String(count + 1).padStart(4, "0")}.tar.xz`;
	return month === FIRST ? file : `${month}/${file}`;
}
