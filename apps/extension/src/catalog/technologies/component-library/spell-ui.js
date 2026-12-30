export default {
	id: "spell-ui",
	name: "Spell UI",
	website: "https://spell.sh",
	category: "Component library",
	// ports to other frameworks write the same names
	requires: ["react"],
	signals: [
		// the colors its shimmer text and its gradient wave text set in a class
		{
			dom: "[class*='[--shimmer-contrast:'], [class*='[--gradient-wave-base:']",
		},
		// the names it gives its spinners, in their code
		{
			script: /["'`]SpellUI\.\w+["'`]/,
			label: "its components' names in its code",
		},
	],
};
