// The popup's side of the frame it is drawn in, inside the page (see
// ../page/panel.js): it says how tall it is, and when to close. In the
// browser's own popup, which opens where a page lets no frame in, the browser
// does both.

/** Whether the popup is drawn inside a page. */
export const framed = window !== top;

let tabId;
let ready = !framed;
let height = 0;

const main = document.querySelector("main");
const tell = (message) =>
	tabId === undefined
		? Promise.resolve()
		: chrome.tabs.sendMessage(tabId, message).catch(() => {});

const measure = () => {
	height = main.getBoundingClientRect().height;
	void tell({ panel: "size", height, ready });
};

/** Whether the popup is on screen yet: until then, nothing in it moves. */
export const shown = () => ready;

/** Puts the popup on screen, once it has something to show. */
export function reveal() {
	if (ready) return;
	ready = true;
	measure();
}

/** Closes the popup. */
export function shut() {
	if (framed) void tell({ panel: "close" });
	else window.close();
}

/** The tab the popup is on. */
export async function tabOf() {
	if (!framed) {
		const [tab] = await chrome.tabs.query({
			active: true,
			currentWindow: true,
		});
		return tab;
	}
	const tab = await chrome.tabs.getCurrent();
	tabId = tab?.id;
	document.documentElement.dataset.framed = "";
	new ResizeObserver(measure).observe(main);
	addEventListener("blur", () => void tell({ panel: "away" }));
	// a page slow to read opens on "Reading the page…"
	setTimeout(reveal, 400);
	return tab;
}
