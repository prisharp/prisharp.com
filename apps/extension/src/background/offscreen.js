// Runs in the offscreen page: reports the color scheme now and on every
// change, so the worker can tint the toolbar icon.
const scheme = matchMedia("(prefers-color-scheme: dark)");
const report = () =>
	chrome.runtime.sendMessage({ type: "scheme", dark: scheme.matches });

void report();
scheme.addEventListener("change", () => void report());

// Until 2.0.0 the popup kept its settings in localStorage, which it can't read
// from inside a page and a service worker can't read at all: this page hands
// them over once.
const SETTINGS = "prisharp:settings";
const kept = localStorage.getItem(SETTINGS);
if (kept) {
	void chrome.runtime
		.sendMessage({ type: "settings", kept })
		.then(() => localStorage.removeItem(SETTINGS))
		.catch(() => {});
}
