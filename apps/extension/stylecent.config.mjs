import { defineConfig } from "stylecentcss";

// The popup is drawn in prisharp.com's style: Geist for its text, Geist Mono
// for code, in near black and near white. The site is always dark; the popup also has a light theme. The dark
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
			paper: { light: "#f3f4f7", dark: "#08090d" },
			// a tag or a button on a card; the card's own glass is in src/popup/base.css
			well: { light: "rgb(10 12 20 / .065)", dark: "rgb(255 255 255 / .1)" },
			// text: what matters, and the rest
			label: { light: "#0a0b10", dark: "#f2f4f9" },
			hint: { light: "#5b6070", dark: "#9aa1b2" },
			line: { light: "rgb(10 12 20 / .08)", dark: "rgb(255 255 255 / .1)" },
			rim: { light: "#b3b8c5", dark: "#3a3f4d" },
			// one that is shutting down, or no longer supported
			warn: { light: "#a34a00", dark: "#ffb070" },
			// what is on or picked, and what is drawn on it
			fill: { light: "#0a0b10", dark: "#f2f4f9" },
			"on-fill": { light: "#ffffff", dark: "#0a0b10" },
			focus: { light: "#0a0b10", dark: "#c9d0e6" },
		},
		boxShadow: {
			// a card of glass: its edge, lit from above, and the shadow under it
			card: "inset 0 1px 0 light-dark(#fff, rgb(255 255 255 / .16)), inset 0 0 0 1px light-dark(rgb(10 12 20 / .06), rgb(255 255 255 / .07)), 0 1px 2px light-dark(rgb(10 12 20 / .06), rgb(0 0 0 / .5)), 0 10px 24px -14px light-dark(rgb(10 12 20 / .22), #000)",
			// a clearer pane on a card: the row under the pointer
			pane: "inset 0 1px 0 light-dark(transparent, rgb(255 255 255 / .12)), inset 0 0 0 1px light-dark(rgb(10 12 20 / .05), rgb(255 255 255 / .06))",
			// the edge of a radio or a box with nothing in it
			ring: "inset 0 0 0 1.5px light-dark(#b3b8c5, #3a3f4d)",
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
