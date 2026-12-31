// Chrome shows an extension's toolbar icon as is: it does not follow the
// browser into dark mode. An offscreen page watches the color scheme, which a
// service worker cannot, and the worker swaps in the matching icon.
// It also opens the popup inside the page, in click.js, and keeps the
// technology count on the icon, in count.js.

import "./click.js";
import "./count.js";
import { repaint } from "./badge.js";

async function tint(dark) {
	const tone = dark ? "dark" : "light";
	await chrome.storage.session.set({ dark });
	await chrome.action.setIcon({
		path: {
			16: `/assets/icons/action/${tone}-16.png`,
			32: `/assets/icons/action/${tone}-32.png`,
		},
	});
	// each tab's tag is drawn for the toolbar it sits on
	await repaint();
}

async function watch() {
	if (await chrome.offscreen.hasDocument()) return;
	await chrome.offscreen.createDocument({
		url: "src/background/offscreen.html",
		reasons: ["MATCH_MEDIA"],
		justification: "Match the toolbar icon to the browser's light or dark mode",
	});
}

// The settings kept by a version before 2.0.0 (see offscreen.js), unless some
// were changed since.
async function adopt(kept) {
	const KEY = "prisharp:settings";
	if ((await chrome.storage.local.get(KEY))[KEY]) return;
	await chrome.storage.local.set({ [KEY]: JSON.parse(kept) });
}

chrome.runtime.onMessage.addListener((message, _sender, reply) => {
	if (message?.type === "scheme") void tint(message.dark);
	if (message?.type === "settings") {
		void adopt(message.kept).then(() => reply(true));
		return true;
	}
});
chrome.runtime.onStartup.addListener(() => void watch());
chrome.runtime.onInstalled.addListener(() => void watch());
