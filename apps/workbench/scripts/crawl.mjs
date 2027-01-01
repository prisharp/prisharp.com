// The crawl: a few thousand popular sites, visited once a month each, with what
// each page loaded saved on this machine, to find where a technology is used.
//
//   pnpm crawl                    visit every site in crawl/sites.json not yet
//                                 saved this month
//         --month 2027-01         that month's pages instead: to go on with a crawl
//                                 after its month ended. With any option below, the
//                                 month to read, or else the newest one in which
//                                 every site of both lists was visited
//         --list sample           the sites in crawl/sample.json instead
//   pnpm crawl --draw <csv>       draw crawl/sample.json from a full Tranco list:
//                                 1000 sites at random from ranks 100,001 to
//                                 1,000,000, the same ones for the same list
//   pnpm crawl --limit 100        only the first 100 sites of the list, to try it
//   pnpm crawl --retry            visit again, once, the sites that didn't open
//   pnpm crawl --search <regex>   list the saved sites where the regex matches,
//                                 with the text around each match; give several
//                                 --search to look for each in one pass
//         --in <fields>           only in some fields, such as resources,scripts
//         --list sample           only the sites in crawl/sample.json, or with
//                                 --list sites only the top sites; both otherwise
//   pnpm crawl --report           run today's catalog on every finished month,
//                                 offline, so all are counted by the same rules.
//                                 For each, write how many sites show each
//                                 technology, to crawl/months/, and which site
//                                 shows which, to results/ in the private
//                                 prisharp/crawl. From the newest, also write
//                                 crawl/README.md, crawl/counts.json, what
//                                 prisharp.com's pages need, to crawl/pages.json,
//                                 and shown.json in prisharp/crawl. With --month,
//                                 only that month
//   pnpm crawl --report <id>      the sites that show one technology, with evidence
//   pnpm crawl --unknown          list what the saved sites load that no technology
//                                 claims, on 2 or more sites, most sites first:
//                                 third-party hosts, CDN packages, WordPress
//                                 plugins, generators, headers and globals
//         --min <n>               only what shows on n or more sites
//         --list sample           only the sites in crawl/sample.json, or with
//                                 --list sites only the top sites; both otherwise
//         --again                 rank again from what the last run of the same
//                                 list read, without reading every site
//   pnpm crawl --check <id>       the checks a new technology passes before it's
//                                 added: 2 sites other than its own, from either
//                                 list or one from each, found from a name it
//                                 gives itself, and no file another
//                                 technology already claims. Give several ids,
//                                 as a,b, to check a batch in one pass. One too
//                                 rare for the crawl can pass on 2 live sites
//                                 instead, which `pnpm live` opens and records
//
// Adult, betting, piracy, malware and scam sites are left out of both lists,
// where `null` holds their place: see leaveOut in shown.mjs.
//
// The sites are the top of a Tranco list, a public ranking kept in the
// repository so every crawl visits the same ones, and a sample of smaller
// sites drawn from lower in the same list. Each is visited once a month, as an
// ordinary browser would, and what it loaded goes to a folder for that month in
// node_modules/.cache/crawl, never committed.
//
// A saved site keeps the raw page, not only what today's catalog asks for: its
// files, headers, the text of its scripts and stylesheets, its HTML, and the
// names of its globals, classes, attributes and element keys. So a technology
// added after the crawl is checked against every saved site without visiting
// any of them again.

import {
	existsSync,
	mkdirSync,
	readFileSync,
	statSync,
	writeFileSync,
} from "node:fs";
import { availableParallelism } from "node:os";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
	isMainThread,
	parentPort,
	Worker,
	workerData,
} from "node:worker_threads";
import { gunzipSync, gzipSync } from "node:zlib";
import { collect } from "extension/collect";
import { detect, probes } from "extension/detect";
import { categories, technologies } from "extension/technologies";
import { passing, showsPage } from "./answer.mjs";
import { claims, rank, unclaimed, verdict } from "./candidates.mjs";
import { writeCombinations } from "./combinations.mjs";
import { compare } from "./compare.mjs";
import {
	asMonth,
	everySite,
	finished,
	folder,
	newest,
	saved,
	settled,
	thisMonth,
	whole,
} from "./months.mjs";
import {
	LEFT_OUT,
	leaveOut,
	once,
	resultsPath,
	SHOWN,
	shown,
	siteOf,
	STORE,
	written,
	writtenResults,
} from "./shown.mjs";

const at = (path) => fileURLToPath(new URL(path, import.meta.url));
const json = (path) => JSON.parse(readFileSync(at(path), "utf8"));

const SITES = "../crawl/sites.json";
const SAMPLE = "../crawl/sample.json";
const LISTS = { sites: SITES, sample: SAMPLE };
const REPORT = "../crawl/README.md";
const COUNTS = "../crawl/counts.json";
const MONTHS = "../crawl/months/";
const CHANGES = "../crawl/changes.json";
const LIVE = "../crawl/live.json";
export const USER_AGENT =
	"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";

// how much of a page is kept, so thousands of sites fit on one disk
const LIMIT = {
	file: 1_000_000,
	files: 8_000_000,
	html: 1_000_000,
	names: 10_000,
	nodes: 60_000,
};

const pathOf = (host, month) => `${folder(month)}${host}.json.gz`;

const save = (host, month, record) =>
	writeFileSync(pathOf(host, month), gzipSync(JSON.stringify(record)));

export const load = (host, month) =>
	JSON.parse(gunzipSync(readFileSync(pathOf(host, month))).toString("utf8"));

/**
 * The hosts of a list in crawl/, or none if it isn't there. The place of a site
 * left out holds `null`, so the others keep their rank.
 */
const listed = (path) => (existsSync(at(path)) ? json(path).sites : []);

/**
 * The benchmark's holdout sites, which no signal may be written from: the
 * search, --unknown, --check and --report <id> never read them.
 */
export const holdout = () =>
	new Set(
		json("../bench/sites.json")
			.filter((site) => site.holdout)
			.map((site) => new URL(site.url).hostname.replace(/^www\./, "")),
	);

/**
 * The hosts of one list in crawl/, `sites` or `sample`, or every host given
 * when no list is named.
 */
export const inList = (hosts, list) => {
	if (list === undefined) return hosts;
	if (!Object.hasOwn(LISTS, list))
		throw new Error(
			`No list named "${list}": use ${Object.keys(LISTS).join(" or ")}.`,
		);
	const wanted = new Set(listed(LISTS[list]));
	return hosts.filter((host) => wanted.has(host));
};

/** The saved sites a new signal may come from: all but the holdout. */
const readable = (list, month) => {
	const hidden = holdout();
	const visited = new Set(everySite());
	return inList(saved(month), list).filter(
		(host) => visited.has(host) && !hidden.has(host),
	);
};

// Runs inside the page: the names a technology could leave, whatever it is.
// `builtins` are the globals of an empty page, left out. Each global is kept
// as a tree a few levels deep, so a path such as `Kameleoon.API.Core` can be
// read again offline; its values are kept when they're short.
function names({ builtins, limit }) {
	const skip = new Set(builtins);
	let budget = limit.nodes;
	const keysOf = (value) => {
		const keys = new Set();
		for (
			let object = value;
			object && object !== Object.prototype && object !== Function.prototype;
			object = Object.getPrototypeOf(object)
		) {
			try {
				for (const key of Object.getOwnPropertyNames(object)) keys.add(key);
			} catch {
				break;
			}
			if (keys.size > 100) break;
		}
		for (const key of ["length", "name", "prototype", "caller", "arguments"])
			keys.delete(key);
		return [...keys].slice(0, 100);
	};
	// A value as a leaf: short values themselves, an object or function as
	// `true` until it is opened. `true` says it is there, with no version.
	const leaf = (value) => {
		if (value === null || value === undefined) return null;
		if (typeof value === "string") return value.slice(0, 200);
		if (typeof value === "number" || typeof value === "boolean") return value;
		return true;
	};
	const openable = (value) =>
		(typeof value === "object" || typeof value === "function") &&
		value !== null &&
		value !== window &&
		!(value instanceof Node);
	// Level by level across every global, so a heavy one can't use up the
	// budget before the others get their first levels. An object reached
	// twice, as jQuery is as `$`, shares one tree.
	const globals = {};
	const trees = new Map();
	let level = [];
	for (const name of Object.getOwnPropertyNames(window)) {
		if (skip.has(name)) continue;
		let value;
		try {
			value = window[name];
		} catch {
			continue;
		}
		globals[name] = leaf(value);
		if (openable(value)) level.push({ value, holder: globals, key: name });
	}
	for (let depth = 1; depth < 4 && level.length && budget > 0; depth++) {
		const deeper = [];
		for (const { value, holder, key } of level) {
			if (trees.has(value)) {
				holder[key] = trees.get(value);
				continue;
			}
			if (budget <= 0) break;
			const node = {};
			trees.set(value, node);
			holder[key] = node;
			for (const name of keysOf(value)) {
				if (budget-- <= 0) break;
				let child;
				try {
					child = value[name];
				} catch {
					continue;
				}
				node[name] = leaf(child);
				if (openable(child))
					deeper.push({ value: child, holder: node, key: name });
			}
		}
		level = deeper;
	}
	// as plain data: a shared tree copied where it's used, a loop cut short
	let copies = limit.nodes * 2;
	const copy = (node, above) => {
		if (node === null || typeof node !== "object") return node;
		if (above.has(node) || copies-- <= 0) return true;
		above.add(node);
		const out = {};
		for (const [key, value] of Object.entries(node))
			out[key] = copy(value, above);
		above.delete(node);
		return out;
	};
	const plainGlobals = copy(globals, new Set());

	const elements = [...document.querySelectorAll("*")].slice(0, 5000);
	const classes = new Set();
	const attributes = new Set();
	const keys = new Set();
	for (const element of elements) {
		for (const name of element.classList ?? []) classes.add(name);
		for (const name of element.getAttributeNames?.() ?? [])
			attributes.add(name);
		for (const key of Object.keys(element)) keys.add(key);
	}
	const cap = (set) => [...set].slice(0, limit.names);
	return {
		globals: plainGlobals,
		classes: cap(classes),
		attributes: cap(attributes),
		keys: cap(keys),
		html: document.documentElement.outerHTML.slice(0, limit.html),
	};
}

async function visit(context, host, builtins) {
	const page = await context.newPage();
	// the text of every script and stylesheet, as the browser received it
	const files = [];
	let total = 0;
	page.on("response", async (response) => {
		const type = response.request().resourceType();
		if (type !== "script" && type !== "stylesheet") return;
		try {
			const text = (await response.text()).slice(0, LIMIT.file);
			if (total + text.length > LIMIT.files) return;
			total += text.length;
			files.push({ url: response.url(), type, text });
		} catch {}
	});
	const response = await page.goto(`https://${host}/`, {
		waitUntil: "load",
		timeout: 30_000,
	});
	const status = response?.status() ?? 0;
	if (passing(status)) throw new Error(`answered ${status}`);
	// analytics and chat widgets come a few seconds after the page loads
	await page.waitForTimeout(3000);
	const snapshot = await page.evaluate(collect, probes(technologies));
	const raw = await page.evaluate(names, { builtins, limit: LIMIT });
	const found = detect(snapshot, technologies, categories);
	return {
		host,
		url: page.url(),
		status,
		date: new Date().toISOString().slice(0, 10),
		// the page's own response, which a HEAD request may not get all of; the
		// collector's, as the extension reads them, come first
		headers: { ...response?.headers(), ...snapshot.headers },
		resources: snapshot.resources,
		meta: snapshot.meta,
		metas: snapshot.metas,
		css: snapshot.css,
		files,
		...raw,
		// what the catalog read at the time, for its deeper paths and values
		probed: { js: snapshot.js, dom: snapshot.dom, script: snapshot.script },
		found: found.map(({ id, name, version }) => ({ id, name, version })),
	};
}

// The same draw every time from the same list: a small seeded generator,
// mulberry32, with the seed kept in crawl/sample.json.
export function random(seed) {
	let state = seed >>> 0;
	return () => {
		state = (state + 0x6d2b79f5) >>> 0;
		let t = state;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

export function draw(rows, { from, to, count, seed }) {
	const next = random(seed);
	const ranks = new Set();
	while (ranks.size < count)
		ranks.add(from + Math.floor(next() * (to - from + 1)));
	return [...ranks].sort((a, b) => a - b).map((rank) => rows[rank - 1]);
}

function drawSample(csv) {
	const rows = readFileSync(csv, "utf8")
		.trim()
		.split(/\r?\n/)
		.map((line) => line.split(",")[1]);
	const top = json(SITES);
	if (top.sites.some((host, index) => host && rows[index] !== host))
		throw new Error(`${csv} is not Tranco list ${top.list}`);
	const ranks = { from: 100_001, to: 1_000_000, count: 1000, seed: 14 };
	const sample = {
		source: top.source,
		list: top.list,
		url: top.url,
		generated: top.generated,
		ranks: [ranks.from, ranks.to],
		seed: ranks.seed,
		sites: draw(rows, ranks).map((host) => (leaveOut({ host }) ? null : host)),
	};
	writeFileSync(at(SAMPLE), `${JSON.stringify(sample, null, "\t")}\n`);
	console.log(`Wrote ${SAMPLE.slice(3)}: ${sample.sites.length} sites.`);
}

async function crawl({ retry, limit, list, month }) {
	const { chromium } = await import("playwright");
	const sites = json(LISTS[list] ?? SITES)
		.sites.slice(0, limit)
		.filter(Boolean);
	mkdirSync(folder(month), { recursive: true });
	const done = new Set(saved(month));
	const todo = sites.filter((host) => {
		if (!done.has(host)) return true;
		return retry && !settled(load(host, month));
	});
	console.log(
		`${todo.length} of ${sites.length} sites to visit, saved under ${month}.`,
	);

	const browser = await chromium.launch();
	const blank = await browser.newPage();
	const builtins = await blank.evaluate(() =>
		Object.getOwnPropertyNames(window),
	);
	await blank.close();

	let next = 0;
	let opened = 0;
	const worker = async () => {
		while (next < todo.length) {
			const index = next++;
			const host = todo[index];
			const context = await browser.newContext({
				userAgent: USER_AGENT,
				viewport: { width: 1280, height: 800 },
				ignoreHTTPSErrors: true,
			});
			try {
				const record = await Promise.race([
					visit(context, host, builtins),
					new Promise((_, reject) =>
						setTimeout(() => reject(new Error("took over 60 seconds")), 60_000),
					),
				]);
				if (leaveOut(record)) {
					// what it showed isn't kept, only that it was visited
					const { date } = record;
					save(host, month, { host, error: LEFT_OUT, date, again: true });
					console.log(`Left out: ${host}`);
				} else {
					save(host, month, record);
					opened++;
				}
			} catch (error) {
				const message = String(error.message).split("\n")[0];
				save(host, month, {
					host,
					error: message,
					date: new Date().toISOString(),
					...(done.has(host) && { again: true }),
				});
			}
			await context.close().catch(() => {});
			if ((index + 1) % 50 === 0)
				console.log(
					`${index + 1} of ${todo.length} visited, ${opened} opened.`,
				);
		}
	};
	await Promise.all(Array.from({ length: 8 }, worker));
	await browser.close();
	console.log(`Done: ${opened} of ${todo.length} opened.`);
	// also those found before the crawl was stopped and started again: a saved
	// page is never this small
	const left = sites.filter(
		(host) =>
			statSync(pathOf(host, month), { throwIfNoEntry: false })?.size < 1000 &&
			load(host, month).error === LEFT_OUT,
	);
	if (left.length)
		console.log(
			`${left.length} turned out to be adult, betting, piracy or scam sites, and nothing of them was kept. Put null in their place in crawl/${list ?? "sites"}.json, so they aren't opened again: ${left.join(", ")}`,
		);
}

/** The fields of a saved site a search looks in, each as lines of text. */
export function fields(record, only) {
	const all = {
		resources: () => record.resources ?? [],
		headers: () =>
			Object.entries(record.headers ?? {}).map(
				([name, value]) => `${name}: ${value}`,
			),
		meta: () =>
			Object.entries(record.meta ?? {}).map(
				([name, value]) => `${name}: ${value}`,
			),
		globals: () => paths(record.globals ?? {}),
		classes: () => record.classes ?? [],
		attributes: () => record.attributes ?? [],
		keys: () => record.keys ?? [],
		html: () => [record.html ?? ""],
		css: () => [record.css ?? ""],
		scripts: () =>
			(record.files ?? []).map(({ url, text }) => `${url}\n${text}`),
	};
	return Object.fromEntries(
		Object.entries(all)
			.filter(([field]) => !only || only.includes(field))
			.map(([field, lines]) => [field, lines()]),
	);
}

// a global tree as one line per path, `Kameleoon.API.Core`, with its value
function paths(tree) {
	const lines = [];
	const stack = [[tree, ""]];
	while (stack.length) {
		const [node, prefix] = stack.pop();
		for (const [key, value] of Object.entries(node)) {
			const path = prefix ? `${prefix}.${key}` : key;
			if (value && typeof value === "object") {
				lines.push(path);
				stack.push([value, path]);
			} else if (typeof value === "string" || typeof value === "number") {
				lines.push(`${path} = ${value}`);
			} else {
				lines.push(path);
			}
		}
	}
	return lines;
}

/** Where a regex matches in a saved site: each field, and the text around it. */
export function search(record, regex, only) {
	const hits = [];
	for (const [field, lines] of Object.entries(fields(record, only))) {
		for (const line of lines) {
			const match = regex.exec(line);
			if (!match) continue;
			const start = Math.max(0, match.index - 40);
			hits.push({
				field,
				text: line
					.slice(start, match.index + match[0].length + 40)
					.replace(/\s+/g, " "),
			});
			// one hit per field is enough to tell where to look
			break;
		}
	}
	return hits;
}

// what `collect` reads for a value: a version when it is one, else `true`
const plain = (value) => {
	if (typeof value === "string" || typeof value === "number")
		return String(value);
	if (value && typeof value === "object") {
		const first = Object.values(value).find(
			(item) => typeof item === "string" || typeof item === "number",
		);
		// an array kept as a tree has its items under "0", "1"
		if ("0" in value && first !== undefined) return String(first);
	}
	return true;
};

const read = (tree, path) => {
	let value = tree;
	for (const key of path.split(".")) {
		if (value === null || typeof value !== "object" || !(key in value))
			return undefined;
		value = value[key];
	}
	return value;
};

/**
 * A snapshot of a saved site, as `collect` would have read it with today's
 * probes. `dom` answers the selectors, from the saved HTML.
 */
export function rebuild(record, wanted, dom = {}) {
	const globals = record.globals ?? {};
	const js = {};
	for (const path of wanted.js) {
		const value = record.probed?.js?.[path] ?? read(globals, path);
		if (value === undefined || value === null || value === false) continue;
		js[path] = record.probed?.js?.[path] ?? plain(value);
	}
	const names = Object.keys(globals);
	const keys = record.keys ?? [];
	const attributes = record.attributes ?? [];
	const classes = new Set(record.classes ?? []);
	const script = { ...record.probed?.script };
	const domain = (url) => new URL(url).hostname.split(".").slice(-2).join(".");
	for (const { key, source, flags, except, only } of wanted.script) {
		if (key in script) continue;
		const regex = new RegExp(source, flags);
		if (only) {
			const theirs = new RegExp(only);
			const from = (record.files ?? []).filter(
				({ type, text }) => type === "script" && regex.test(text),
			);
			if (
				from.length &&
				from.every(
					({ url }) => theirs.test(url) && domain(url) !== domain(record.url),
				)
			)
				script[key] = true;
			continue;
		}
		for (const { type, text } of record.files ?? []) {
			if (type !== "script") continue;
			const match = regex.exec(text);
			if (!match || except?.some((one) => text.includes(one))) continue;
			script[key] = match[1] ?? true;
			break;
		}
	}
	return {
		url: record.url,
		js,
		jsPrefix: wanted.jsPrefix.filter((prefix) =>
			names.some(
				(name) =>
					name.startsWith(prefix) &&
					// the names a signal leaves out, as `collect` reads them
					!wanted.except?.[prefix]?.some((one) =>
						one.endsWith("*")
							? name.startsWith(one.slice(0, -1))
							: name === one,
					),
			),
		),
		dom: { ...dom, ...record.probed?.dom },
		domKey: [
			...wanted.domKey.filter((prefix) =>
				keys.some((key) => key.startsWith(prefix)),
			),
			...wanted.domKeyExact.filter((key) => keys.includes(key)),
		],
		attrPrefix: wanted.attrPrefix.filter((prefix) =>
			attributes.some((name) => name.startsWith(prefix)),
		),
		classes: wanted.classes.filter((name) => classes.has(name)),
		resources: record.resources ?? [],
		meta: record.meta ?? {},
		metas: record.metas ?? {},
		headers: record.headers ?? {},
		html: record.html ?? "",
		css: record.css ?? "",
		where: {},
		script,
		file: [],
	};
}

// A saved page's own Content-Security-Policy would lock the page it's read
// back in, for every site after it.
export const unlocked = (html) =>
	html.replace(/<meta[^>]+http-equiv=["']?content-security-policy[^>]*>/gi, "");

/**
 * The selectors, answered on a saved page's HTML in a browser page that runs
 * no script and loads nothing. Pass the same `reader` from site to site.
 */
export async function selectors(reader, html, wanted) {
	const read = async (page) => {
		await page.setContent(unlocked(html), {
			waitUntil: "domcontentloaded",
			timeout: 10_000,
		});
		return page.evaluate((list) => {
			const dom = {};
			for (const { selector, attr, prop } of list) {
				let element;
				try {
					element = document.querySelector(selector);
				} catch {}
				if (!element) continue;
				const value = attr ? element.getAttribute(attr) : true;
				dom[`${selector}|${attr ?? prop ?? ""}`] = value ?? true;
			}
			return dom;
		}, wanted.dom);
	};
	// a page that hangs or is left unusable is swapped for a new one, without
	// waiting on the old one to close
	const within = (page) =>
		Promise.race([
			read(page),
			new Promise((_, reject) =>
				setTimeout(() => reject(new Error("took over 15 seconds")), 15_000),
			),
		]);
	try {
		return await within(reader.page);
	} catch {
		reader.page.close().catch(() => {});
		// the browser itself can close, late in a long run
		if (reader.browser.isConnected())
			reader.page = await reader.context.newPage();
		else Object.assign(reader, await reader.again());
		return within(reader.page).catch(() => ({}));
	}
}

/**
 * A browser page to read saved pages in, offline. The network is turned off
 * rather than each request stopped with a route: a page swapped out while a
 * stopped request is still pending makes Playwright throw outside any catch.
 */
export async function reader(chromium) {
	const browser = await chromium.launch();
	const context = await browser.newContext({
		javaScriptEnabled: false,
		offline: true,
	});
	return {
		browser,
		context,
		page: await context.newPage(),
		again: () => reader(chromium),
	};
}

// One share of the saved sites, read with the whole catalog: what each shows,
// the day it was visited, and the evidence for `id` when one is asked for.
// With `comparing`, also what it shows by the rule in compare.mjs.
async function reportShare(hosts, month, id, comparing) {
	const { chromium } = await import("playwright");
	const wanted = probes(technologies);
	const offline = await reader(chromium);
	const read = [];
	for (const host of hosts) {
		const record = load(host, month);
		if (!showsPage(record)) continue;
		const dom = await selectors(offline, record.html ?? "", wanted);
		const found = detect(
			rebuild(record, wanted, dom),
			technologies,
			categories,
		);
		const tech = found.find((one) => one.id === id);
		read.push({
			host,
			site: siteOf(record),
			date: record.date.slice(0, 10),
			ids: found.map((one) => one.id),
			// what the saved page alone says, to set one month against another
			alone: comparing
				? detect(
						rebuild({ ...record, probed: undefined }, wanted, dom),
						technologies,
						categories,
					).map((one) => one.id)
				: undefined,
			versions: Object.fromEntries(
				found.filter((one) => one.version).map((one) => [one.id, one.version]),
			),
			hit: tech && {
				version: tech.version,
				evidence: tech.evidence.map(({ kind, text }) => `${kind}: ${text}`),
			},
		});
	}
	await offline.browser.close();
	return read;
}

/** The sites saved in a month that showed their page, by address, with what each shows. */
async function readMonth(month, { hidden = new Set(), id, comparing } = {}) {
	const here = new Set(saved(month));
	const hosts = [...new Set([...listed(SITES), ...listed(SAMPLE)])].filter(
		(host) => here.has(host) && !hidden.has(host),
	);
	const read = await shared(
		{ task: "report", month, id, comparing },
		undefined,
		hosts,
	);
	const sites = new Map(read.flat().map((site) => [site.host, site]));
	return { hosts, sites };
}

/** The saved sites that show one technology, with the evidence. */
async function reportOne(id, month) {
	const { hosts, sites } = await readMonth(month, {
		hidden: holdout(),
		id,
	});
	const matched = hosts.filter((host) => sites.get(host)?.hit);
	for (const host of matched) {
		const { version, evidence } = sites.get(host).hit;
		console.log(
			`${host}${version ? ` (${version})` : ""}: ${evidence.join("; ")}`,
		);
	}
	console.log(`${matched.length} of ${sites.size} sites, in ${month}.`);
}

/** How many sites of a list show each technology, and the rows of its table. */
const table = (list, sites) => {
	// each site once, though several addresses can lead to it
	const opened = once(list, sites);
	const has = opened.map((site) => new Set(site.ids));
	const rows = technologies
		.map((tech) => ({
			tech,
			count: has.filter((ids) => ids.has(tech.id)).length,
		}))
		.sort(
			(a, b) => b.count - a.count || a.tech.name.localeCompare(b.tech.name),
		);
	return {
		sites: opened,
		visited: list.filter(Boolean).length,
		left: list.filter((host) => host === null).length,
		opened: opened.length,
		answered: list.filter((host) => sites.has(host)).length,
		days: opened.map((site) => site.date).sort(),
		counts: Object.fromEntries(
			rows
				.filter((row) => row.count > 0)
				.map(({ tech, count }) => [tech.id, count]),
		),
		none: rows.filter((row) => row.count === 0).length,
		lines: [
			"| Technology | Category | Sites |",
			"| --- | --- | --- |",
			...rows
				.filter((row) => row.count > 0)
				.map(
					({ tech, count }) => `| ${tech.name} | ${tech.category} | ${count} |`,
				),
		],
	};
};

/** The same counts for a program to read, as prisharp.com does. */
const plainCounts = ({ visited, opened, days, counts }) => ({
	sites: visited,
	opened,
	from: days[0],
	to: days.at(-1),
	counts,
});

async function report(named) {
	// said before the sites are read, which takes minutes
	if (!existsSync(STORE)) {
		throw new Error(
			`${STORE} is missing: run pnpm crawl:restore, which needs access to prisharp/crawl`,
		);
	}
	const ready = finished();
	const wanted = named ? [named] : ready;
	const absent = wanted.filter((month) => !ready.includes(month));
	if (!ready.length || absent.length) {
		throw new Error(
			`Not every site was visited in ${absent.join(", ") || "any month here: run pnpm crawl:restore"}.`,
		);
	}
	// every month is counted by today's catalog, or the lines between them would
	// show what was added to it
	const pieces = `${STORE}pieces.json`;
	const kept = existsSync(pieces)
		? whole(JSON.parse(readFileSync(pieces, "utf8")))
		: [];
	const missing = kept.filter((month) => !ready.includes(month));
	if (!named && missing.length) {
		throw new Error(
			`Not all of ${missing.join(", ")} is on this machine: run pnpm crawl:restore --month <month> for each, or report one month at a time with --month.`,
		);
	}
	// the site's numbers come from the newest month, also when it's only kept
	const last = [...ready, ...kept].reduce((a, b) => (a > b ? a : b));
	// two months are only set against each other when both are read here and now
	const comparing = wanted.length > 1;
	const changes = [];
	let before;
	for (const month of wanted) {
		const sites = await reportMonth(month, month === last, comparing);
		if (!comparing) break;
		// kept without the rest, as every month's sites would fill the memory
		const after = new Map(
			[...sites]
				.filter(([, { alone }]) => alone)
				.map(([host, { site, alone }]) => [host, { site, ids: alone }]),
		);
		if (before) {
			changes.push({
				from: before.month,
				to: month,
				sites: compare(listed(SITES), before.pages, after),
				sample: compare(listed(SAMPLE), before.pages, after),
			});
		}
		before = { month, pages: after };
	}
	if (changes.length) {
		writeFileSync(at(CHANGES), `${JSON.stringify(changes, null, "\t")}\n`);
		for (const { from, to, sites, sample } of changes)
			console.log(
				`${from} to ${to}: compared ${sites.sites} top sites and ${sample.sites} smaller ones that showed their page in both.`,
			);
		console.log(`Wrote ${CHANGES.slice(3)}.`);
	}
	console.log("Run pnpm crawl:keep to push what is in prisharp/crawl.");
}

/** Writes what a month's sites show, and the site's own files from the newest. */
async function reportMonth(month, isNewest, comparing) {
	const { sites } = await readMonth(month, { comparing });
	const top = table(listed(SITES), sites);
	const sample = existsSync(at(SAMPLE))
		? table(listed(SAMPLE), sites)
		: undefined;
	const data = {
		sites: plainCounts(top),
		...(sample && { sample: plainCounts(sample) }),
	};
	const counts = `${JSON.stringify(data, null, "\t")}\n`;
	mkdirSync(at(MONTHS), { recursive: true });
	writeFileSync(at(`${MONTHS}${month}.json`), counts);
	const results = resultsPath(month);
	mkdirSync(dirname(results), { recursive: true });
	writeFileSync(
		results,
		writtenResults({ sites: top.sites, sample: sample?.sites ?? [] }),
	);
	console.log(`Wrote crawl/months/${month}.json and ${results}.`);
	if (!isNewest) return sites;

	writeFileSync(at(REPORT), readme(top, sample));
	writeFileSync(at(COUNTS), counts);
	const which = shown(top.sites);
	writeFileSync(SHOWN, written(which));
	// loaded here, as only a full report needs the site's own code
	const { writePages } = await import("./pages.mjs");
	writePages(which);
	writeCombinations(which);
	console.log(
		`Wrote ${[REPORT, COUNTS].map((path) => path.slice(3)).join(", ")}, crawl/pages.json, crawl/combinations.json and ${SHOWN}.`,
	);
	return sites;
}

/** crawl/README.md, from the tables of both lists. */
function readme(topTable, sampleTable) {
	const { list, url } = json(SITES);
	const lines = [
		"# Crawl",
		"",
		`How many of the sites in [\`sites.json\`](sites.json), the top ${listed(SITES).length.toLocaleString("en")} of Tranco list [${list}](${url}) without ${topTable.left} adult, betting, piracy and scam sites, show each technology, and below, how many of a sample of smaller sites from the same list. Written by \`pnpm crawl --report\` from the pages \`pnpm crawl\` saved; see [\`scripts/crawl.mjs\`](../scripts/crawl.mjs).`,
		"",
		`${topTable.answered} of ${topTable.visited} addresses showed a page of their own, and led to ${topTable.opened} different sites. Each site is counted once. One that answered with an error or a block page is left out, and many of the top addresses are servers with no page, such as CDNs and APIs. Only counts are written here. [\`pages.json\`](pages.json) has the numbers prisharp.com's technology pages draw, with up to 10 example sites for a technology, and \`pnpm crawl --report <id>\` lists the saved sites that show one, with the evidence.`,
		"",
	];
	const sample = existsSync(at(SAMPLE)) ? json(SAMPLE) : undefined;
	if (sampleTable) {
		lines.push(
			"- [Top sites](#top-sites)",
			"- [Smaller sites](#smaller-sites)",
			"",
			"## Smaller sites",
			"",
			`${sample.sites.length} sites in [\`sample.json\`](sample.json), drawn at random from ranks ${sample.ranks[0].toLocaleString("en")} to ${sample.ranks[1].toLocaleString("en")} of the same list by \`pnpm crawl --draw\`, with seed ${sample.seed}, less ${sampleTable.left} left out like those above. ${sampleTable.answered} of ${sampleTable.visited} saved addresses showed a page of their own, and led to ${sampleTable.opened} different sites.`,
			...(sample.cost
				? [
						"",
						`Measured before the run, on its first ${sample.cost.tried} sites: ${sample.cost.seconds} seconds with 8 sites at a time, and ${(sample.cost.bytesPerSite / 1e6).toFixed(2)} MB saved a site, so about ${Math.round(((sample.cost.seconds / sample.cost.tried) * sample.sites.length) / 60)} minutes and ${((sample.cost.bytesPerSite * sample.sites.length) / 1e9).toFixed(2)} GB for all ${sample.sites.length}. The run took ${sample.cost.minutes} minutes and saved ${(sample.cost.bytes / 1e6).toFixed(0)} MB.`,
					]
				: []),
			"",
			`${sampleTable.none} of ${technologies.length} technologies show on none of them.`,
			"",
			...sampleTable.lines,
			"",
			"## Top sites",
			"",
		);
	}
	lines.push(
		`${topTable.none} of ${technologies.length} technologies show on none of them.`,
		"",
		...topTable.lines,
		"",
	);
	return lines.join("\n");
}

// One share of the saved sites, searched for each regex: what a worker does.
function share(hosts, month, sources, only) {
	const regexes = sources.map((source) => new RegExp(source, "i"));
	const found = [];
	let opened = 0;
	for (const host of hosts) {
		const record = load(host, month);
		if (record.error) continue;
		opened++;
		for (const [index, regex] of regexes.entries()) {
			const hits = search(record, regex, only);
			if (hits.length) found.push({ host, index, hits });
		}
	}
	return { found, opened };
}

// Each regex in one pass over the saved sites, as reading them is the slow
// part, shared out across the machine's cores.
async function find(sources, only, list, month) {
	const shares = await shared({ sources, only, month }, list);
	const found = shares
		.flatMap((one) => one.found)
		.sort((a, b) => a.host.localeCompare(b.host) || a.index - b.index);
	const opened = shares.reduce((total, one) => total + one.opened, 0);
	for (const { host, index, hits } of found) {
		console.log(sources.length > 1 ? `${host} (${sources[index]})` : host);
		for (const { field, text } of hits) console.log(`  ${field}: ${text}`);
	}
	for (const [index, source] of sources.entries())
		console.log(
			`${sources.length > 1 ? `${source}: ` : ""}${found.filter((one) => one.index === index).length} of ${opened} sites.`,
		);
}

// One share of the saved sites, with what each shows that nothing claims.
function unknownShare(hosts, month) {
	const index = claims(technologies);
	const wanted = probes(technologies);
	const perSite = [];
	for (const host of hosts) {
		const record = load(host, month);
		if (record.error) continue;
		// what's found without reading the page's elements, which needs a browser
		const ids = detect(rebuild(record, wanted), technologies).map(
			(tech) => tech.id,
		);
		perSite.push({ host, found: unclaimed(record, index), ids });
	}
	return perSite;
}

// Reading every saved site is the slow part: shared out across the cores.
// They are the ones a new signal may come from, unless `hosts` names them.
async function shared(data, list, hosts = readable(list, data.month)) {
	const workers = Math.max(1, availableParallelism());
	return Promise.all(
		Array.from(
			{ length: workers },
			(_, worker) =>
				new Promise((resolve, reject) => {
					const thread = new Worker(new URL(import.meta.url), {
						workerData: {
							...data,
							hosts: hosts.filter((_, index) => index % workers === worker),
						},
					});
					thread.once("message", resolve);
					thread.once("error", reject);
				}),
		),
	);
}

// a list's own files for each month, so --again never ranks one from another's
const unknownPath = (list, month, type) =>
	at(
		`../node_modules/.cache/crawl-unknown-${month}${list ? `-${list}` : ""}.${type}`,
	);

async function unknown(min, again, list, month) {
	const path = unknownPath(list, month, "md");
	const sitesPath = unknownPath(list, month, "json");
	// what each site shows, kept so the ranking can be tried again without
	// reading every site: `--unknown --again`
	const perSite =
		again && existsSync(sitesPath)
			? JSON.parse(readFileSync(sitesPath, "utf8"))
			: (await shared({ task: "unknown", month }, list)).flat();
	mkdirSync(at("../node_modules/.cache/"), { recursive: true });
	writeFileSync(sitesPath, JSON.stringify(perSite));
	const rows = rank(perSite, { min });
	const named = new Map(technologies.map((tech) => [tech.id, tech.name]));
	const cell = (text) =>
		String(text).slice(0, 100).replaceAll("|", "\\|").replaceAll("`", "'");
	const table = (list, withColumn) => [
		`| Sites | Kind | Name |${withColumn ? " With |" : ""} Seen on |`,
		`| --- | --- | --- |${withColumn ? " --- |" : ""} --- |`,
		...list.map(
			(row) =>
				`| ${row.sites.length} | ${row.kind} | ${cell(row.name)} |${withColumn ? ` ${named.get(row.with)} |` : ""} ${row.examples
					.map(({ host, example }) => `${host}: \`${cell(example)}\``)
					.join("<br>")} |`,
		),
	];
	const fresh = rows.filter((row) => !row.with);
	const known = rows.filter((row) => row.with);
	const lines = [
		"# What no technology claims",
		"",
		`Written by \`pnpm crawl --unknown${list ? ` --list ${list}` : ""}\` from ${perSite.length} sites saved in ${month}: what ${min} or more of them load or show that no technology in the catalog matches.`,
		"",
		`## Candidates for new technologies: ${fresh.length}`,
		"",
		...table(fresh, false),
		"",
		`## Seen with a technology already found: ${known.length}`,
		"",
		"Nearly always on the same sites as one technology the catalog already finds, so likely that technology's own: a new signal for it, not a new technology.",
		"",
		...table(known, true),
		"",
	];
	mkdirSync(at("../node_modules/.cache/"), { recursive: true });
	writeFileSync(path, lines.join("\n"));
	for (const { kind, name, sites } of fresh.slice(0, 40))
		console.log(
			`${String(sites.length).padStart(5)}  ${kind.padEnd(16)} ${name}`,
		);
	console.log(
		`${fresh.length} candidates on ${min} or more of ${perSite.length} sites, and ${known.length} more seen with a technology already found, written to ${path}.`,
	);
}

// The technology as one signal, so a single signal can be asked whether it
// matched, whatever weight it has in the whole.
export const alone = (tech, signal) => ({
	id: tech.id,
	name: tech.name,
	category: tech.category,
	signals: [{ ...signal, weight: 100 }],
});

// One share of the saved sites, checked for each technology in `ids`: on
// which sites it's found, from which of its signals, and from which files.
async function checkShare(hosts, month, ids) {
	const targets = technologies.filter((tech) => ids.includes(tech.id));
	// they, and the technologies they need found before they can be
	const needed = new Set(
		targets.flatMap((tech) => [
			tech.id,
			...(tech.requires ?? []),
			...tech.signals.flatMap((signal) => signal.found ?? []),
		]),
	);
	const subset = technologies.filter((tech) => needed.has(tech.id));
	const wanted = probes(subset);
	const offline = wanted.dom.length
		? await reader((await import("playwright")).chromium)
		: undefined;
	const hits = Object.fromEntries(ids.map((id) => [id, []]));
	let opened = 0;
	for (const host of hosts) {
		const record = load(host, month);
		if (record.error) continue;
		opened++;
		const dom = offline
			? await selectors(offline, record.html ?? "", wanted)
			: {};
		const page = rebuild(record, wanted, dom);
		const found = detect(page, subset, categories);
		for (const tech of targets) {
			const one = found.find((item) => item.id === tech.id);
			if (!one) continue;
			const signals = tech.signals.flatMap((signal, index) =>
				!signal.found && detect(page, [alone(tech, signal)]).length > 0
					? [index]
					: [],
			);
			const resources = record.resources ?? [];
			hits[tech.id].push({
				host,
				signals,
				urls: resources.filter((url) =>
					signals.some((index) => tech.signals[index].resource?.test(url)),
				),
				resources,
				evidence: one.evidence.map(({ kind, text }) => ({ kind, text })),
			});
		}
	}
	await offline?.browser.close();
	return { opened, hits };
}

async function check(ids, month) {
	const missing = ids.filter(
		(id) => !technologies.some((tech) => tech.id === id),
	);
	if (missing.length) {
		console.log(
			`No technology with the id ${missing.map((id) => `"${id}"`).join(", ")}. Run pnpm catalog first.`,
		);
		process.exitCode = 1;
		return;
	}
	const shares = await shared({ task: "check", ids, month });
	const opened = shares.reduce((total, one) => total + one.opened, 0);
	const failed = [];
	const recorded = json(LIVE);
	for (const id of ids) {
		const tech = technologies.find((one) => one.id === id);
		const hits = shares
			.flatMap((one) => one.hits[id])
			.sort((a, b) => a.host.localeCompare(b.host))
			.map((hit) => ({
				...hit,
				signals: hit.signals.map((index) => tech.signals[index]),
			}));
		const live = recorded[id]?.sites ?? [];
		const result = verdict(tech, hits, technologies, live);
		console.log(`\n${tech.name} (${id})`);
		for (const site of result.sites) {
			const hit = hits.find((one) => one.host === site.host);
			const note = site.own
				? " (its own site)"
				: site.confirmed
					? ""
					: " (only from text: check live)";
			console.log(
				`  ${site.host}${note}: ${hit.evidence
					.map(({ kind, text }) => `${kind}: ${text}`)
					.join("; ")}`,
			);
		}
		for (const { host, url, with: other } of result.overlaps)
			console.log(`  ${host}: ${url} is also ${other}'s`);
		console.log(
			`  Found on ${hits.length} of ${opened} sites, ${result.confirmed} of them other than its own and from a name it gives itself.`,
		);
		if (live.length)
			console.log(
				`  Opened live on ${recorded[id].date}: ${live.map((site) => site.url).join(", ")}.`,
			);
		if (result.pass) console.log("  Passes.");
		else {
			failed.push(tech.name);
			for (const problem of result.problems)
				console.log(`  Fails: ${problem}.`);
		}
	}
	if (ids.length > 1)
		console.log(
			`\n${ids.length - failed.length} of ${ids.length} pass.${failed.length ? ` Not yet: ${failed.join(", ")}.` : ""}`,
		);
	if (failed.length) process.exitCode = 1;
}

if (!isMainThread) {
	const { task, hosts, month, sources, only, ids } = workerData;
	parentPort.postMessage(
		task === "unknown"
			? unknownShare(hosts, month)
			: task === "check"
				? await checkShare(hosts, month, ids)
				: task === "report"
					? await reportShare(hosts, month, workerData.id, workerData.comparing)
					: share(hosts, month, sources, only),
	);
}

// run as a command, not as a search's worker or from a test
if (isMainThread && process.argv[1] === fileURLToPath(import.meta.url)) {
	const args = process.argv.slice(2);
	const option = (name) => {
		const index = args.indexOf(name);
		return index === -1 ? undefined : (args[index + 1] ?? "");
	};
	const named = args.includes("--month")
		? asMonth(option("--month"))
		: undefined;
	if (args.includes("--search")) {
		const sources = args.flatMap((arg, index) =>
			arg === "--search" ? [args[index + 1]] : [],
		);
		await find(
			sources,
			option("--in")?.split(","),
			option("--list"),
			named ?? newest(),
		);
	} else if (args.includes("--unknown")) {
		await unknown(
			Number(option("--min")) || 2,
			args.includes("--again"),
			option("--list"),
			named ?? newest(),
		);
	} else if (args.includes("--check")) {
		// several at once, as reading the saved sites is the slow part:
		// --check a,b or --check a --check b
		await check(
			args.flatMap((arg, index) =>
				arg === "--check" ? args[index + 1].split(",").filter(Boolean) : [],
			),
			named ?? newest(),
		);
	} else if (args.includes("--draw")) {
		drawSample(option("--draw"));
	} else if (args.includes("--report")) {
		const id = option("--report");
		if (id && !id.startsWith("--")) await reportOne(id, named ?? newest());
		else await report(named);
	} else {
		await crawl({
			retry: args.includes("--retry"),
			limit: Number(option("--limit")) || undefined,
			list: option("--list"),
			month: named ?? thisMonth(),
		});
	}
}
