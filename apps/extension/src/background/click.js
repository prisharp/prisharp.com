// A click on the toolbar icon: the popup opens inside the page, where it can
// have round corners (see panel.js), or closes when it is open. On a page that
// lets no frame in, or that no extension may read, the browser's own popup opens
// instead, and keeps opening there until the tab loads another page.
//
// Only Chrome runs this: in Firefox, a frame inside a page gets neither the
// tabs nor the scripting the popup reads the page with, so Firefox keeps its
// own popup (see scripts/firefox.mjs).

import { readable } from "./readable.js";
import { panel } from "../page/panel.js";

const POPUP = "src/popup/popup.html";

async function native(tab) {
	await chrome.action.setPopup({ tabId: tab.id, popup: POPUP });
	await chrome.action.openPopup({ windowId: tab.windowId }).catch(() => {});
}

/** Opens the popup on a tab, or closes it. */
export async function click(tab) {
	if (!tab?.id || !readable(tab.url)) return;
	const zoom = await chrome.tabs.getZoom(tab.id).catch(() => 1);
	let opened;
	try {
		const [result] = await chrome.scripting.executeScript({
			target: { tabId: tab.id },
			func: panel,
			args: [chrome.runtime.getURL(POPUP), zoom],
			injectImmediately: true,
		});
		opened = result?.result;
	} catch {
		// a page the browser keeps extensions out of: the popup says so
		const now = await chrome.tabs.get(tab.id).catch(() => null);
		if (now?.url === tab.url) await native(tab);
		return;
	}
	// `undefined` when the page went away while the popup opened
	if (opened === false) await native(tab);
}

chrome.action?.onClicked?.addListener((tab) => void click(tab));
chrome.tabs.onUpdated.addListener((tabId, change) => {
	if (change.status === "loading") {
		void chrome.action?.setPopup?.({ tabId, popup: "" }).catch(() => {});
	}
});
chrome.tabs.onZoomChange?.addListener(({ tabId, newZoomFactor }) => {
	void chrome.tabs
		.sendMessage(tabId, { panel: "zoom", zoom: newZoomFactor })
		.catch(() => {});
});
