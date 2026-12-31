import { defineConfig } from "stylecentcss";

// The popup is drawn in prisharp.com's style: Geist for its text, Geist Mono
// for code, in near white on near black. It is always dark, as the site is. The
// colors are the site's, from apps/web/stylecent.config.mjs, by the same names.
// The fonts ship inside the extension (see src/popup/base.css).
export default defineConfig({
	source: ["./src/**/*.{html,js}"],
	output: "./src/popup/popup.css",
	theme: {
		fonts: {
			sans: '"Geist Variable", ui-sans-serif, system-ui, sans-serif',
			mono: '"Geist Mono Variable", ui-monospace, Menlo, Consolas, monospace',
		},
		colors: {
			// the page, and what is on a card
			paper: "#08090d",
			// a tag or a button on a card; the card's own glass is in src/popup/base.css
			well: "rgb(255 255 255 / .1)",
			// text: what matters, and the rest
			label: "#f2f4f9",
			hint: "#9aa1b2",
			line: "rgb(255 255 255 / .1)",
			// one that is shutting down, or no longer supported
			warn: "#ffb070",
			// a switch, a radio or a check: sunk into the glass when it is off,
			// clear glass when it is on, with what lights up on it
			sunk: "rgb(0 0 0 / .35)",
			lit: "rgb(255 255 255 / .2)",
			fill: "#f2f4f9",
			focus: "#ffffff",
		},
		boxShadow: {
			// a card of glass: its edge, lit from above, and the shadow under it
			card: "inset 0 1px 0 rgb(255 255 255 / .16), inset 0 0 0 1px rgb(255 255 255 / .07), 0 1px 2px rgb(0 0 0 / .5), 0 10px 24px -14px #000",
			// a clearer pane on a card: the row under the pointer
			pane: "inset 0 1px 0 rgb(255 255 255 / .12), inset 0 0 0 1px rgb(255 255 255 / .06)",
			// what the keyboard is on: light on its top edge, and a halo around it
			// or inside it
			halo: "inset 0 1px 0 rgb(255 255 255 / .6), 0 0 0 3px rgb(255 255 255 / .08)",
			"halo-in":
				"inset 0 1px 0 rgb(255 255 255 / .6), inset 0 0 0 4px rgb(255 255 255 / .05)",
			// a switch, a radio or a check, off and on
			sunk: "inset 0 1px 3px rgb(0 0 0 / .5), inset 0 0 0 1px rgb(255 255 255 / .17)",
			lit: "inset 0 1px 0 rgb(255 255 255 / .28), inset 0 0 0 1px rgb(255 255 255 / .16)",
			// the knob, and the light around it when it is on
			knob: "0 1px 2px rgb(0 0 0 / .5)",
			glow: "0 1px 2px rgb(0 0 0 / .45), 0 0 10px rgb(200 210 255 / .5)",
		},
		easings: {
			// the knob settles just past its place, then back
			spring: "cubic-bezier(0.3, 1.35, 0.5, 1)",
		},
		states: {
			// a setting that is on, or the choice picked
			on: "[aria-checked=true]",
		},
	},
});
