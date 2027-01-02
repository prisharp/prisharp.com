// Which tabs Prisharp has something to show for.

/** Whether a tab holds a page Prisharp can try to read. */
export const readable = (url) => /^https?:/.test(url ?? "");

/**
 * Whether a click on a tab's icon opens the popup. Only Firefox needs telling:
 * it opens its own (see scripts/firefox.mjs). In Chrome, click.js opens it.
 */
export async function opens(tabId, yes) {
	const popup = chrome.runtime?.getManifest?.().action.default_popup;
	if (popup) await chrome.action.setPopup({ tabId, popup: yes ? popup : "" });
}
