// The popup's settings, kept in the extension's own storage. Until 2.0.0 they
// were in the popup's localStorage, which a browser can keep apart for each
// site the popup is drawn in, or refuse there. The count on the
// toolbar icon is not here: it is on while Prisharp holds access to every
// site (see badge.js).

const DEFAULTS = {
	// "Copy the list" and "Copy" are hidden until turned on
	showCopy: false,
	// what "Copy the list" writes: "list", the npm packages on one line, or
	// "markdown"; "text", from before the list, now means the list
	format: "list",
	// the site checks, on a page opened from under the list: Open Graph, feeds…
	showOffers: true,
	// "Show on page" on evidence found on elements
	showInspect: true,
};

const KEY = "prisharp:settings";

async function load() {
	try {
		const { [KEY]: kept } = await chrome.storage.local.get(KEY);
		if (kept) return kept;
	} catch {
		// private windows can refuse storage
	}
	try {
		return JSON.parse(localStorage.getItem(KEY));
	} catch {
		return null;
	}
}

const current = { ...DEFAULTS, ...(await load()) };

/** One setting's value. */
export const setting = (name) => current[name];

/** Changes one setting and keeps it for the next time the popup opens. */
export function set(name, value) {
	current[name] = value;
	// refused, the change still holds while the popup is open
	void chrome.storage.local.set({ [KEY]: current }).catch(() => {});
}
