// Which technologies the top sites use together, two or three at a time, for
// prisharp.com/stacks: how many sites show each, and up to 10 of them as
// examples, only from the sites crawl/pages.json already names.
//
//   pnpm combinations    write crawl/combinations.json from the list in
//                        prisharp/crawl, as `pnpm crawl --report` does

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { technologies } from "extension/technologies";
import { examples, read } from "../../web/src/technologies/numbers.ts";
import { SHOWN } from "./shown.mjs";

const FILE = fileURLToPath(
	new URL("../crawl/combinations.json", import.meta.url),
);

const PAGES = fileURLToPath(new URL("../crawl/pages.json", import.meta.url));

/** What a site is built on. Each combination has one of these, named first. */
const BASES = new Set([
	"App framework",
	"Site generator",
	"Server framework",
	"Website builder",
	"CMS",
	"E-commerce",
	"UI framework",
]);

/** What is picked to go with it: how a site looks and works, not what it runs on or who it sends data to. */
const PARTS = new Set([
	...BASES,
	"JS library",
	"UI widget",
	"Component library",
	"CSS framework",
	"CSS-in-JS",
	"Icon set",
	"Authentication",
	"Backend",
	"Payments",
]);

/** Brought by a build tool or by WordPress itself, not picked by anyone. */
const UNPICKED = new Set(["core-js", "twemoji"]);

/** Fewer sites than this are too few to say anything about. */
export const LEAST = 20;
/** How many times more often than by chance two have to meet. */
export const OFTEN = 2;

/** Two sites with at least this many technologies each can be told to be alike. */
const ENOUGH = 12;
/** How much of what either shows both must, to count as one site. */
const ALIKE = 0.85;
/** The same for two with one name, such as shop.com and shop.co.uk. */
const NAMED_ALIKE = 0.5;

/** Parts of an address that come before a country's ending, as in shop.co.uk. */
const SECOND = /^(?:ac|co|com|edu|go|gob|gov|ne|net|or|org)$/;

/** The name in an address: "shop" in shop.com, www.shop.co.uk and m.shop.de. */
export function nameOf(host) {
	const parts = host.split(".");
	const at = parts.length - 2;
	return parts[at > 0 && SECOND.test(parts[at]) ? at - 1 : at] ?? host;
}

/** How much of what two sites show is on both: 1 is all of it. */
function alike(a, b) {
	const [few, many] = a.size < b.size ? [a, b] : [b, a];
	if (few.size < NAMED_ALIKE * many.size) return 0;
	let both = 0;
	for (const id of few) if (many.has(id)) both++;
	return both / (a.size + b.size - both || 1);
}

/**
 * The sites, less those built as one that is better placed is: a company's
 * sites for each country, or a publisher's magazines. Otherwise what one
 * company picked once would count as many sites that picked it. They are told
 * by what they show, as their names often differ.
 */
export function apart(sites) {
	const kept = [];
	const named = new Map();
	for (const site of sites.toSorted((a, b) => a.rank - b.rank)) {
		const name = site.host && nameOf(site.host);
		const same = (name && named.get(name)) || [];
		if (same.some((one) => alike(site.on, one.on) >= NAMED_ALIKE)) continue;
		if (
			site.on.size >= ENOUGH &&
			kept.some(
				(one) => one.on.size >= ENOUGH && alike(site.on, one.on) >= ALIKE,
			)
		)
			continue;
		kept.push(site);
		if (name) named.set(name, [...same, site]);
	}
	return kept;
}

/**
 * Every combination that is on enough sites, most sites first. Left out are a
 * technology and what it always brings (Next.js and React), two of one family,
 * a part of a technology (Next.js's App Router), and two that meet about as
 * often as any two would.
 */
export function combinations(sites, catalog, least = LEAST) {
	const byId = new Map(catalog.map((tech) => [tech.id, tech]));
	const brings = (id, seen = new Set()) => {
		for (const next of [
			...(byId.get(id)?.implies ?? []),
			...(byId.get(id)?.requires ?? []),
		]) {
			if (seen.has(next)) continue;
			seen.add(next);
			brings(next, seen);
		}
		return seen;
	};
	const above = new Map(catalog.map(({ id }) => [id, brings(id)]));
	const family = (a, b) =>
		byId.get(a).brand !== undefined && byId.get(a).brand === byId.get(b).brand;
	const partOf = (id) =>
		[...above.get(id)].some((up) => byId.has(up) && family(id, up));
	const taken = new Set(
		catalog
			.filter(
				(tech) =>
					PARTS.has(tech.category) &&
					!UNPICKED.has(tech.id) &&
					!partOf(tech.id),
			)
			.map((tech) => tech.id),
	);
	const isBase = (id) => BASES.has(byId.get(id).category);

	const kept = sites.map((ids) => ids.filter((id) => taken.has(id)).sort());
	const single = tally(kept.flatMap((ids) => ids));
	const fits = (a, b) =>
		!above.get(a).has(b) && !above.get(b).has(a) && !family(a, b);

	const pairs = tally(
		kept.flatMap((ids) =>
			ids.flatMap((a, at) => ids.slice(at + 1).map((b) => `${a} ${b}`)),
		),
	);
	const met = new Set(
		[...pairs]
			.filter(([key, count]) => {
				const [a, b] = key.split(" ");
				const chance = (single.get(a) * single.get(b)) / sites.length;
				return count >= least && fits(a, b) && count >= OFTEN * chance;
			})
			.map(([key]) => key),
	);
	const trios = tally(
		kept.flatMap((ids) =>
			ids.flatMap((a, i) =>
				ids.slice(i + 1).flatMap((b, j) =>
					met.has(`${a} ${b}`)
						? ids
								.slice(i + j + 2)
								.filter((c) => met.has(`${a} ${c}`) && met.has(`${b} ${c}`))
								.map((c) => `${a} ${b} ${c}`)
						: [],
				),
			),
		),
	);

	return [...[...met].map((key) => [key, pairs.get(key)]), ...trios]
		.map(([key, count]) => ({ ids: key.split(" "), count }))
		.filter(({ ids, count }) => count >= least && ids.some(isBase))
		.map(({ ids, count }) => ({ ids: ordered(ids, isBase, single), count }))
		.sort(
			(a, b) => b.count - a.count || (a.ids.join() < b.ids.join() ? -1 : 1),
		);
}

/** What the site is built on first, then the most used. */
const ordered = (ids, isBase, single) =>
	[...ids].sort(
		(a, b) =>
			Number(isBase(b)) - Number(isBase(a)) || single.get(b) - single.get(a),
	);

function tally(keys) {
	const counts = new Map();
	for (const key of keys) counts.set(key, (counts.get(key) ?? 0) + 1);
	return counts;
}

/**
 * The most visited sites that show all of a combination, by the rules of a
 * technology's examples, and none that crawl/pages.json doesn't name already.
 */
export function namedFor(ids, sites, named) {
	const mine = sites.filter((site) => ids.every((id) => site.on.has(id)));
	return examples(
		ids[0],
		mine.map((site) => (named.has(site.host) ? site : { ...site, host: null })),
	);
}

/** Writes crawl/combinations.json from the full list of sites. Run after crawl/pages.json is written. */
export function writeCombinations(shown) {
	const all = read(shown);
	const sites = apart(all);
	const named = new Set(
		Object.values(JSON.parse(readFileSync(PAGES, "utf8")).examples).flatMap(
			(list) => list.map(([host]) => host),
		),
	);
	const found = combinations(
		sites.map((site) => [...site.on]),
		technologies,
	).map((one) => ({ ...one, sites: namedFor(one.ids, sites, named) }));
	writeFileSync(
		FILE,
		`{"opened":${all.length},"counted":${sites.length},"combinations":[\n${found
			.map((one) => JSON.stringify(one))
			.join(",\n")}\n]}\n`,
	);
	return found.length;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	if (!existsSync(SHOWN)) {
		throw new Error(
			`${SHOWN} is missing: run pnpm crawl:restore, which needs access to prisharp/crawl`,
		);
	}
	const count = writeCombinations(JSON.parse(readFileSync(SHOWN, "utf8")));
	console.log(`Wrote crawl/combinations.json: ${count} combinations.`);
}
