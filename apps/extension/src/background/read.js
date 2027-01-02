// Reads each page a few moments after it loads, here in the browser, the same
// way the popup does it, and keeps what it found for when the popup opens.
// Nothing is sent anywhere. What a page only shows while it loads is in the list
// this way, even when nobody clicks until later.
//
// A page it can't read, such as the Chrome Web Store, keeps nothing, and the
// popup says so. On a blank tab, a new tab or one of the browser's own pages,
// clicking the icon opens nothing: the browser doesn't show Prisharp their
// address, and there is nothing on them to read.

import { collect } from "../page/collect.js";
import { detect, merge, probes } from "../engine/detect.js";
import { categories, technologies } from "../catalog/catalog.js";
import { drop, recall, remember } from "./looks.js";
import { opens, readable } from "./readable.js";

/** How long after a page loads it is read a second time. */
export const LATER = 5000;

/** The second read waiting for each tab, by tab id. */
const timers = new Map();

/** Calls off a tab's second read, as when it loads another page or closes. */
const stop = (tabId) => {
	clearTimeout(timers.get(tabId));
	timers.delete(tabId);
};

/** Reads a tab's page, or `null` when the browser keeps Prisharp out. */
async function look(tab) {
	try {
		const [result] = await chrome.scripting.executeScript({
			target: { tabId: tab.id },
			world: "MAIN",
			func: collect,
			args: [probes(technologies)],
		});
		return result.result;
	} catch {
		return null;
	}
}

/** Reads a tab the way the popup does and keeps what it found. */
async function read(tab, again = true) {
	if (!tab?.id) return;
	await opens(tab.id, readable(tab.url)).catch(() => {});
	if (!readable(tab.url)) return;
	const page = await look(tab);
	// the tab may have moved on while the page was read
	const now = await chrome.tabs.get(tab.id).catch(() => null);
	if (!page || now?.url !== tab.url) return;
	const found = merge(
		[await recall(tab.id, tab.url), detect(page, technologies, categories)],
		technologies,
		categories,
	);
	await remember(tab.id, tab.url, found);
	// much of a page arrives after it loads: read it once more
	if (again) {
		stop(tab.id);
		const timer = setTimeout(() => {
			timers.delete(tab.id);
			void read(tab, false).catch(() => {});
		}, LATER);
		timer.unref?.();
		timers.set(tab.id, timer);
	}
}

const readAll = async () => {
	for (const tab of await chrome.tabs.query({})) void read(tab);
};

chrome.tabs.onUpdated.addListener((tabId, change, tab) => {
	if (change.status === "loading") {
		// while it loads, the popup reads the page itself
		void opens(tabId, readable(tab.url)).catch(() => {});
		stop(tabId);
		void drop(tabId);
	}
	if (change.status === "complete") void read(tab);
});

chrome.tabs.onRemoved?.addListener((tabId) => {
	stop(tabId);
	void drop(tabId);
});

// The tabs already open loaded before Prisharp was there to see them, or
// before the browser started it again.
chrome.runtime.onInstalled.addListener(() => void readAll());
chrome.runtime.onStartup?.addListener(() => void readAll());
