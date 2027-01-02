import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vite-plus/test";
import { firefox } from "../../scripts/firefox.mjs";
import { page } from "../helpers.js";

const manifest = JSON.parse(
	readFileSync(new URL("../../manifest.json", import.meta.url), "utf8"),
);

test("each page is read as it loads: Prisharp holds access to every site", () => {
	assert.deepEqual(manifest.host_permissions, ["<all_urls>"]);
	assert.equal(manifest.optional_host_permissions, undefined);
	assert.ok(!manifest.permissions.includes("tabs"));
	// what was found on each tab, kept for when the popup opens
	assert.ok(manifest.permissions.includes("storage"));
});

test("Firefox reads each page in a background script of its own", () => {
	const gecko = firefox(manifest);
	assert.deepEqual(gecko.background, {
		scripts: ["src/background/read.js"],
		type: "module",
	});
	assert.deepEqual(gecko.host_permissions, ["<all_urls>"]);
	assert.ok(!gecko.permissions.includes("offscreen"));
});

// A browser with tabs open before Prisharp was installed: two sites, the
// Chrome Web Store, which no extension may read, and a new tab, whose address
// the browser doesn't show.
test("installed, it keeps what each open tab uses, and only a page can open the popup", async () => {
	const listeners = {};
	const on = (name) => ({
		addListener: (listener) => {
			listeners[name] = listener;
		},
	});
	const tabs = [
		{ id: 1, url: "https://example.com/" },
		{ id: 2, url: "https://example.org/" },
		{ id: 3, url: "https://chromewebstore.google.com/" },
		{ id: 4 },
	];
	const kept = {};
	const popups = {};
	globalThis.chrome = {
		runtime: {
			onInstalled: on("installed"),
			onStartup: on("startup"),
			getManifest: () => firefox(manifest),
		},
		storage: {
			session: {
				get: async () => ({}),
				set: async (values) => void Object.assign(kept, values),
				remove: async () => {},
			},
		},
		tabs: {
			query: async () => tabs,
			get: async (id) => tabs.find((tab) => tab.id === id),
			onUpdated: on("updated"),
		},
		scripting: {
			executeScript: async ({ target }) => {
				const { url } = tabs.find((tab) => tab.id === target.tabId);
				if (url.includes("chromewebstore")) throw new Error("blocked");
				return [
					{ result: page({ url, headers: { "x-vercel-id": "iad1::abc" } }) },
				];
			},
		},
		action: {
			setPopup: async ({ tabId, popup }) => {
				popups[tabId] = popup;
			},
		},
	};
	try {
		await import("../../src/background/read.js");
		await listeners.installed({ reason: "install" });
		await new Promise((resolve) => setTimeout(resolve, 50));
		assert.deepEqual(
			Object.entries(kept).map(([key, { found }]) => [key, found.length]),
			[
				["found:1", 1],
				["found:2", 1],
			],
		);
		const popup = "src/popup/popup.html";
		assert.deepEqual(popups, { 1: popup, 2: popup, 3: popup, 4: "" });
	} finally {
		delete globalThis.chrome;
	}
});
