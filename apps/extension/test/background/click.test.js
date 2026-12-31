import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, test } from "vite-plus/test";
import { firefox } from "../../scripts/firefox.mjs";

const manifest = JSON.parse(
	readFileSync(new URL("../../manifest.json", import.meta.url), "utf8"),
);

const POPUP = "src/popup/popup.html";
let calls;
let answer;

beforeEach(() => {
	calls = [];
	const event = { addListener: () => {} };
	globalThis.chrome = {
		runtime: { getURL: (path) => `chrome-extension://id/${path}` },
		tabs: {
			onUpdated: event,
			getZoom: async () => 1.5,
			get: async (id) => ({ id, url: "https://example.com/" }),
		},
		scripting: {
			executeScript: async ({ args }) => {
				calls.push(["panel", ...args]);
				return [{ result: await answer() }];
			},
		},
		action: {
			onClicked: event,
			setPopup: async ({ popup }) => calls.push(["popup", popup]),
			openPopup: async () => calls.push(["open"]),
			setBadgeBackgroundColor: async () => {},
			setBadgeText: async ({ text }) => calls.push(["badge", text]),
		},
	};
});
afterEach(() => {
	delete globalThis.chrome;
});

const tab = { id: 1, windowId: 1, url: "https://example.com/" };
const PANEL = ["panel", `chrome-extension://id/${POPUP}`, 1.5];

test("the icon opens the popup inside the page, whatever the page's zoom", async () => {
	const { click } = await import("../../src/background/click.js");
	answer = async () => true;
	await click(tab);
	assert.deepEqual(calls, [PANEL]);
});

test("where a page lets no frame in, the browser's own popup opens", async () => {
	const { click } = await import("../../src/background/click.js");
	answer = async () => false;
	await click(tab);
	assert.deepEqual(calls, [PANEL, ["popup", POPUP], ["open"]]);
});

test("a page no extension may read gets a red cross, a blank tab nothing", async () => {
	const { click } = await import("../../src/background/click.js");
	answer = async () => {
		throw new Error("blocked");
	};
	await click(tab);
	assert.deepEqual(calls.at(-1), ["badge", "×"]);
	calls = [];
	await click({ id: 2 });
	assert.deepEqual(calls, []);
});

test("in Chrome a page can frame the popup, and nothing else; Firefox opens its own", () => {
	assert.equal(manifest.action.default_popup, undefined);
	assert.deepEqual(
		manifest.web_accessible_resources.flatMap(({ resources }) => resources),
		[POPUP],
	);
	const gecko = firefox(manifest);
	assert.equal(gecko.action.default_popup, POPUP);
	assert.equal(gecko.web_accessible_resources, undefined);
});
