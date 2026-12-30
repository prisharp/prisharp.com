export default {
	id: "magic-ui",
	name: "Magic UI",
	website: "https://magicui.design",
	category: "Component library",
	// ports to other frameworks write the same names
	requires: ["react"],
	signals: [
		// the sizes its border beam, shiny text and neon card set on themselves.
		// `--shimmer-color` and its marquee's `--duration` are other kits' too.
		{
			dom: "[style*='--border-beam-width'], [style*='--shiny-width'], [style*='--neon-first-color']",
		},
		// its theme toggle, in its code
		{
			script: /--magicui-theme-(?:toggle-vt-duration|vt-clip-from)/,
			label: "its theme toggle's names in its code",
		},
	],
};
