// Runs inside the page, in the extension's own world, when the toolbar icon is
// clicked: draws the popup in a frame at the top right of the page, with round
// corners, which the browser's own popup window can't have. Clicked again, it
// closes it. `chrome.scripting` serializes this function, so it cannot use
// anything from outside its body.
//
// The frame is the extension's own page, so the site can't read what it shows,
// and it stands in a closed shadow root, so the site's CSS can't reach it. The
// popup says how tall it is through the extension's messages, which the site
// can't hear.
//
// Resolves to whether the popup opened, so the background can open the
// browser's own where a page allows no frame.

export function panel(src, zoom) {
	const WIDTH = 384;
	const TALLEST = 600;
	const GAP = 12;
	const WAIT = 2500;
	const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
	const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

	if (globalThis.prisharpPanel?.()) return true;
	// one left by an earlier version of the extension, which can't answer
	for (const old of document.querySelectorAll("prisharp-panel")) old.remove();

	// Set as important: a site's `* { ... !important }` reaches the host.
	const style = (element, rules) => {
		for (const [name, value] of Object.entries(rules)) {
			element.style.setProperty(name, value, "important");
		}
	};

	// The page's zoom would draw the popup larger or smaller than the browser
	// draws its own.
	let scale = 1 / zoom;
	const tallest = () =>
		Math.max(120, Math.min(TALLEST, innerHeight / scale - GAP * 2));

	const host = document.createElement("prisharp-panel");
	const place = () =>
		style(host, {
			zoom: String(scale),
			"max-width": `${innerWidth / scale - GAP * 2}px`,
		});
	style(host, {
		all: "initial",
		display: "block",
		position: "fixed",
		inset: `${GAP}px ${GAP}px auto auto`,
		width: `${WIDTH}px`,
		margin: "0",
		padding: "0",
		border: "0",
		overflow: "visible",
		background: "transparent",
		"z-index": "2147483647",
		visibility: "hidden",
	});
	place();

	const root = host.attachShadow({ mode: "closed" });
	const sheet = document.createElement("style");
	// 28px: a card's 16px and the 12px around it, so their corners share a centre
	sheet.textContent = `
		[data-shade], [data-sheet] { border-radius: 28px; }
		[data-shade] {
			position: absolute;
			inset: 0;
			box-shadow:
				0 0 0 1px rgb(255 255 255 / 0.14),
				0 0 0 2px rgb(0 0 0 / 0.2),
				0 24px 64px -12px rgb(0 0 0 / 0.55),
				0 8px 20px -8px rgb(0 0 0 / 0.4);
		}
		[data-sheet] {
			position: relative;
			height: 0;
			overflow: hidden;
			background: #08090d;
		}
		iframe {
			display: block;
			width: 100%;
			height: 100%;
			border: 0;
			color-scheme: dark;
		}
	`;
	const shade = document.createElement("div");
	shade.dataset.shade = "";
	const card = document.createElement("div");
	card.dataset.sheet = "";
	const frame = document.createElement("iframe");
	frame.title = "Prisharp";
	frame.allow = "clipboard-write";
	// a page isolated from other origins lets in no other frame
	frame.credentialless = true;
	frame.src = src;
	card.append(frame);
	root.append(sheet, shade, card);

	// The page's focus, given back when the popup closes.
	const before = document.activeElement;

	// Out of the corner under the toolbar's icons, and back into it.
	const move = (closing) => {
		const small = "0 0 calc(100% - 44px) calc(100% - 44px)";
		const order = (one, other) => (closing ? [other, one] : [one, other]);
		const timing = {
			duration: closing ? 260 : 480,
			easing: EASE,
			fill: closing ? "forwards" : "none",
		};
		card.animate(
			order(
				{ clipPath: `inset(${small} round 28px)` },
				{ clipPath: "inset(0 0 0 0 round 28px)" },
			),
			timing,
		);
		// its edge and its shadow, which the card's clip would cut off
		shade.animate(order({ inset: small }, { inset: "0 0 0 0" }), timing);
		return host.animate(
			closing
				? [{ opacity: 1 }, { opacity: 0 }]
				: [{ opacity: 0 }, { opacity: 1 }],
			{
				duration: 120,
				delay: closing ? 140 : 0,
				fill: closing ? "forwards" : "none",
			},
		).finished;
	};

	return new Promise((resolve) => {
		let open = false;

		const onMessage = (message) => {
			if (message?.panel === "close") close();
			if (message?.panel === "away") {
				// another frame of the page took the focus: a click on it, which this
				// page doesn't hear
				setTimeout(() => {
					const { activeElement } = document;
					if (activeElement !== host && activeElement?.tagName === "IFRAME") {
						close();
					}
				});
			}
			if (message?.panel === "zoom") {
				scale = 1 / message.zoom;
				place();
			}
			if (message?.panel !== "size") return;
			card.style.height = `${Math.min(message.height, tallest())}px`;
			if (message.ready && !open) {
				open = true;
				clearTimeout(timer);
				style(host, { visibility: "visible" });
				frame.focus();
				if (!still) void move(false);
				resolve(true);
			}
		};
		const onKey = (event) => {
			// Escape takes off an outline first (see outline.js)
			if (event.key !== "Escape" || globalThis.prisharpClear) return;
			event.stopImmediatePropagation();
			event.preventDefault();
			close();
		};
		const onDown = (event) => {
			if (event.target !== host) close();
		};
		// A site's dialog that keeps the focus to itself would take it back.
		const onFocus = (event) => {
			if (event.target === host || event.relatedTarget === host) {
				event.stopImmediatePropagation();
			}
		};
		const listeners = [
			["keydown", onKey],
			["pointerdown", onDown],
			["focusin", onFocus],
			["focusout", onFocus],
			["resize", place],
			["pagehide", () => host.remove()],
		];

		const close = () => {
			if (globalThis.prisharpPanel !== toggle) return;
			globalThis.prisharpPanel = undefined;
			clearTimeout(timer);
			chrome.runtime.onMessage.removeListener(onMessage);
			for (const [name, listener] of listeners) {
				removeEventListener(name, listener, true);
			}
			resolve(true);
			if (document.activeElement === host) {
				frame.blur();
				before?.focus?.({ preventScroll: true });
			}
			if (still || !open) {
				host.remove();
				return;
			}
			style(host, { "pointer-events": "none" });
			void move(true).then(() => host.remove());
		};
		// Whether there was one to close: a site can have taken it off the page.
		const toggle = () => {
			const there = host.isConnected;
			close();
			return there;
		};
		// No word from the popup: the page let no frame in.
		const timer = setTimeout(() => {
			resolve(false);
			close();
		}, WAIT);

		globalThis.prisharpPanel = toggle;
		chrome.runtime.onMessage.addListener(onMessage);
		for (const [name, listener] of listeners) {
			addEventListener(name, listener, true);
		}

		// Everything outside a modal dialog is out of reach while it is open.
		const dialog = [...document.querySelectorAll("dialog:modal")].at(-1);
		(dialog ?? document.documentElement).append(host);
		// over everything the page has, wherever it stands in it
		host.popover = "manual";
		host.showPopover();
	});
}
