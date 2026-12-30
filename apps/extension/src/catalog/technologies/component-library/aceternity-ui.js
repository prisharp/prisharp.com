export default {
	id: "aceternity-ui",
	name: "Aceternity UI",
	website: "https://ui.aceternity.com",
	category: "Component library",
	// ports to other frameworks write the same names
	requires: ["react"],
	signals: [
		// the settings its glowing effect, lamp and ripple grid keep on their
		// elements, the class of its meteors, and the drawing of its beams
		{
			dom: "[style*='--glowingeffect-border-width'], [class*='[--conic-position:from_'], [class*='[--cell-border-color:'], [class~='animate-meteor-effect'], #paint0_radial_242_278",
		},
		{
			script: /["'`]--glowingeffect-border-width["'`]/,
			label: "its glowing effect's names in its code",
		},
	],
};
