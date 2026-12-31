import { defineConfig } from "stylecentcss";

// The names are the components' own tokens, so they draw in the site's colors
// through their props alone.
export default defineConfig({
	source: ["./src/**/*.{js,jsx,ts,tsx}"],
	theme: {
		states: {
			closing: "[data-ending-style]",
			opening: "[data-starting-style]",
			"from-left": "[data-activation-direction=left]",
			"from-right": "[data-activation-direction=right]",
			hovering: "[data-hovering]",
			indented: "[data-active]",
			nested: "[data-nested-drawer-open]",
			resizing: "[data-separator=active]",
			scrolling: "[data-scrolling]",
			swiped: "[data-swipe-dismiss]",
			swiping: "[data-swiping]",
		},

		keyframes: {
			spin: "to { rotate: 360deg; }",
			leave: "from { opacity: 1; scale: 1; }",
			marquee: "to { translate: calc(var(--marquee-shift) * -1) 0; }",
			blink: "0%, 45% { opacity: 1; } 55%, 100% { opacity: 0; }",
			reveal: "from { opacity: 0; filter: blur(4px); }",
			shimmer: "from { mask-position: 100% 0; } to { mask-position: 0 0; }",
			pulse: "0%, 100% { opacity: .5; } 50% { opacity: 1; }",
			slide: "from { translate: -100% 0; } to { translate: 100% 0; }",
		},

		fonts: {
			sans: '"Geist Variable", ui-sans-serif, system-ui, sans-serif',
			mono: '"Geist Mono Variable", ui-monospace, Menlo, Consolas, monospace',
		},

		// every page is dark: one color for the page, and lighter ones only for
		// what floats over it, for fields and for what is picked
		colors: {
			paper: "#08090d",
			// what floats over the page, such as a drawer or the search
			raised: "#12141b",
			// a field, a menu, or the row that is picked
			well: "#1c1f29",
			// the row pointed at in a menu
			over: "#292d39",

			// text: what matters, the rest, and the quietest
			label: "#f2f4f9",
			soft: "#c3c8d6",
			hint: "#9aa1b2",
			quiet: "#7d8495",
			line: "#1f222c",

			accent: "#8394ff",
			// one that is shutting down, or no longer supported
			warn: "#ffb070",

			// the components' own names for the same colors
			fill: "#eef0f5",
			"fill-edge": "#ffffff",
			"on-fill": "#0a0b10",
			rim: "#2a2e3a",
			shadow: "#000000",
			check: "#f2f4f9",
			focus: "#ffffff",
			field: "#1c1f29",
			edge: "#c3c8d6",
			chip: "#292d39",
			on: "#f2f4f9",
			knob: "#3a3f4d",
		},

		easings: {
			"in-out-cubic": "cubic-bezier(0.65, 0, 0.35, 1)",
			"out-back": "cubic-bezier(0.34, 1.56, 0.64, 1)",
			"out-quart": "cubic-bezier(0.25, 1, 0.5, 1)",
		},

		boxShadow: {
			// a key lit from above, and one that is picked
			key: "inset 0 1px 0 rgb(255 255 255 / .08), 0 1px 2px rgb(0 0 0 / .4)",
			lit: "inset 0 1px 0 #ffffff, 0 1px 2px rgb(0 0 0 / .5)",
			"key-fill":
				"inset 0 1px 0 rgb(255 255 255 / .3), 0 1px 2px rgb(0 0 0 / .4)",
			sunk: "inset 0 1px 2px rgb(0 0 0 / .45)",
			// what the keyboard is on: light on its top edge, and a halo around it
			// or inside it
			halo: "inset 0 1px 0 rgb(255 255 255 / .6), 0 0 0 3px rgb(255 255 255 / .08)",
			"halo-in":
				"inset 0 1px 0 rgb(255 255 255 / .6), inset 0 0 0 4px rgb(255 255 255 / .05)",
			pop: "0 24px 48px -12px #000000",
		},
	},
});
