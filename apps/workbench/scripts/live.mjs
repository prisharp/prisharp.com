// The other way a new technology passes: on two live sites, for one too new or
// too rare for the saved crawl.
//
//   pnpm live <id> <url> <url>   open each address, read it the way the
//                                extension does, and when the technology is
//                                there on two sites, write them to
//                                crawl/live.json, where `pnpm crawl --check`
//                                looks
//
// The rules are the crawl's: neither site is the technology's own, it is found
// from a name it gives itself, and none of its files belong to another
// technology. The sites are different hosts. Whether the two have anything to
// do with its makers is for a person to look at.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { collect } from "extension/collect";
import { detect, probes } from "extension/detect";
import { categories, technologies } from "extension/technologies";
import { verdict } from "./candidates.mjs";
import { alone, USER_AGENT } from "./crawl.mjs";

const FILE = fileURLToPath(new URL("../crawl/live.json", import.meta.url));
const WAIT = 12_000;

/** What one address shows of a technology, as the crawl's check has it. */
async function visit(browser, url, tech) {
	const context = await browser.newContext({ userAgent: USER_AGENT });
	try {
		const page = await context.newPage();
		await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30_000 });
		// much of what is looked for arrives after the page loads
		await page.waitForTimeout(WAIT);
		const look = () => page.evaluate(collect, probes(technologies));
		const read = await look().catch(async () => {
			// the page went on to another while it was read: read that one
			await page.waitForTimeout(WAIT);
			return look();
		});
		const found = detect(read, technologies, categories).find(
			(one) => one.id === tech.id,
		);
		if (!found) return { url };
		const signals = tech.signals.filter(
			(signal) =>
				!signal.found && detect(read, [alone(tech, signal)]).length > 0,
		);
		return {
			url,
			evidence: found.evidence.map(({ kind, text }) => `${kind}: ${text}`),
			hit: {
				host: new URL(read.url).hostname,
				signals,
				resources: read.resources,
				urls: read.resources.filter((one) =>
					signals.some((signal) => signal.resource?.test(one)),
				),
			},
		};
	} catch (error) {
		return { url, error: error.message.split("\n")[0] };
	} finally {
		await context.close().catch(() => {});
	}
}

const [id, ...urls] = process.argv.slice(2);
const tech = technologies.find((one) => one.id === id);
if (!tech || urls.length < 2) {
	console.log(
		tech
			? "Give two addresses or more: pnpm live <id> <url> <url>"
			: `No technology with the id "${id}". Run pnpm catalog first.`,
	);
	process.exitCode = 1;
} else {
	const { chromium } = await import("playwright");
	const browser = await chromium.launch();
	const visits = await Promise.all(
		urls.map((url) => visit(browser, url, tech)),
	);
	await browser.close();
	for (const { url, evidence, error } of visits)
		console.log(`  ${url}: ${error ?? evidence?.join("; ") ?? "not found"}`);
	// one site a host, however many of its addresses were given
	const seen = new Map();
	for (const one of visits)
		if (one.hit && !seen.has(one.hit.host)) seen.set(one.hit.host, one);
	const found = [...seen.values()];
	const result = verdict(
		tech,
		found.map(({ hit }) => hit),
		technologies,
	);
	if (result.pass) {
		const good = new Set(
			result.sites.filter((site) => !site.own).map((site) => site.host),
		);
		const live = JSON.parse(readFileSync(FILE, "utf8"));
		live[id] = {
			date: new Date().toISOString().slice(0, 10),
			sites: found
				.filter(({ hit }) => good.has(hit.host))
				.map(({ url, evidence }) => ({ url, evidence: evidence[0] })),
		};
		const sorted = Object.fromEntries(
			Object.entries(live).sort(([a], [b]) => a.localeCompare(b)),
		);
		writeFileSync(FILE, `${JSON.stringify(sorted, null, "\t")}\n`);
		console.log(`${tech.name} passes: written to crawl/live.json.`);
	} else {
		for (const problem of result.problems) console.log(`  Fails: ${problem}.`);
		process.exitCode = 1;
	}
}
