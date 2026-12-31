// The popup's two motions, by the names they have on prisharp.com. Grow: a page
// grows out of what opened it, and goes back into it as it closes. Fuse: closed
// groups next to each other are one pane, which parts where one opens (base.css
// draws it). Nothing moves under reduced motion.

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const still = matchMedia("(prefers-reduced-motion: reduce)");

// Ends the motion under way at once, so the next starts from a settled page.
let settle = () => {};

const run = (animations, after) => {
	const finish = () => {
		if (settle !== finish) return;
		settle = () => {};
		for (const animation of animations) animation.cancel();
		after();
	};
	settle = finish;
	void Promise.all(animations.map(({ finished }) => finished)).then(
		finish,
		() => {},
	);
};

/**
 * Swaps the page `old` for `page`, which grows out of `opener`; or, going back,
 * `old` shrinks into it. `change` fills the new page before it is measured.
 */
export function grow({ main, old, page, opener, back, change }) {
	settle();
	const height = main.getBoundingClientRect().height;
	const oldBox = old.getBoundingClientRect();
	let at = opener.getBoundingClientRect();
	const corner = getComputedStyle(opener).borderTopLeftRadius;

	old.hidden = true;
	page.hidden = false;
	change();
	if (back) {
		opener.scrollIntoView({ block: "nearest" });
		at = opener.getBoundingClientRect();
	} else scrollTo(0, 0);
	if (still.matches) return;

	const box = main.getBoundingClientRect();
	const layer = back ? old : page;
	const top = oldBox.top - box.top;
	const tall = Math.max(height, box.height, at.bottom - box.top);

	// the page that leaves stays where it was, under or over the one that comes
	old.hidden = false;
	old.inert = true;
	Object.assign(old.style, {
		position: "absolute",
		top: `${top}px`,
		left: 0,
		right: 0,
	});
	// a page further down the markup would be drawn over it without a place in
	// the order, which only a positioned one has
	if (!back) page.style.position = "relative";
	Object.assign(layer.style, { minHeight: `${tall}px`, zIndex: 1 });
	layer.dataset.layer = "";

	const from = back ? oldBox.top : box.top;
	const edges = [
		at.top - from,
		box.right - at.right,
		tall - (at.bottom - from),
		at.left - box.left,
	].map((edge) => `${edge}px`);
	const round = corner === "0px" ? "8px" : corner;
	const small = { clipPath: `inset(${edges.join(" ")} round ${round})` };
	const full = { clipPath: "inset(0px 0px 0px 0px round 16px)" };

	// the glass on its edge, gone once it is the whole popup
	const pane = document.createElement("div");
	pane.dataset.pane = "";
	const offset = back ? top : 0;
	const paneSmall = {
		top: `${at.top - from + offset}px`,
		left: edges[3],
		width: `${at.width}px`,
		height: `${at.height}px`,
		borderRadius: round,
		opacity: 1,
	};
	const paneFull = {
		top: `${offset}px`,
		left: "0px",
		width: `${box.width}px`,
		height: `${tall}px`,
		borderRadius: "16px",
		opacity: 0,
	};
	main.append(pane);

	const timing = {
		duration: back ? 340 : 480,
		easing: EASE,
		fill: "both",
	};
	const order = (one, other) => (back ? [other, one] : [one, other]);
	const within = [...layer.children].map((child, index) =>
		child.animate(
			back
				? [{ opacity: 1 }, { opacity: 0 }]
				: [
						{ opacity: 0, translate: "0 12px" },
						{ opacity: 1, translate: "0 0" },
					],
			back
				? { duration: 140, fill: "both" }
				: {
						duration: 380,
						delay: 50 + 35 * Math.min(index, 6),
						easing: EASE,
						fill: "both",
					},
		),
	);
	run(
		[
			layer.animate(order(small, full), timing),
			pane.animate(order(paneSmall, paneFull), timing),
			main.animate(
				[
					{ height: `${height}px`, overflow: "hidden" },
					{ height: `${box.height}px`, overflow: "hidden" },
				],
				{ ...timing, fill: "none" },
			),
			...within,
			// its button is back before it is gone
			...(back
				? [
						layer.animate([{ opacity: 1 }, { opacity: 0 }], {
							duration: 120,
							delay: 220,
							fill: "both",
						}),
					]
				: []),
		],
		() => {
			pane.remove();
			old.hidden = true;
			old.inert = false;
			for (const one of [old, page]) {
				one.removeAttribute("style");
				delete one.dataset.layer;
			}
		},
	);
}

// What moves on a card as it joins the next ones, or parts from them.
const MOVES = [
	"margin-top",
	"--fuse-up",
	"--fuse-down",
	"--lit-top",
	"--lit-bottom",
];

const look = (card) => {
	const style = getComputedStyle(card);
	return {
		height: `${card.getBoundingClientRect().height}px`,
		...Object.fromEntries(
			MOVES.map((name) => [
				name === "margin-top" ? "marginTop" : name,
				style.getPropertyValue(name),
			]),
		),
	};
};

/**
 * Opens or closes one of the cards by `change`, while the others join it or
 * part from it. `inside` is what shows only when it is open.
 */
export function fuse(cards, inside, change) {
	settle();
	const before = cards.map(look);
	change();
	if (still.matches) return;
	const after = cards.map(look);
	const closing = inside.hidden;
	// what it held fades as it closes over it
	inside.hidden = false;
	inside.inert = closing;
	run(
		[
			...cards.map((card, index) =>
				card.animate(
					[
						{ ...before[index], overflow: "hidden" },
						{ ...after[index], overflow: "hidden" },
					],
					{ duration: 420, easing: EASE },
				),
			),
			inside.animate(
				closing ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 0 }, {}],
				{
					duration: closing ? 160 : 320,
					delay: closing ? 0 : 60,
					fill: "both",
				},
			),
		],
		() => {
			inside.hidden = closing;
			inside.inert = false;
		},
	);
}
