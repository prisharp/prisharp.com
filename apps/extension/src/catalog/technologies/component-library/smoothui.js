export default {
	id: "smoothui",
	name: "SmoothUI",
	website: "https://smoothui.dev",
	category: "Component library",
	// ports to other frameworks write the same names
	requires: ["react"],
	signals: [
		// its two orbs. The sizes its other components read, such as
		// `--sui-control`, are in their stylesheet alone.
		{ dom: ".siri-orb[style*='--blur-amount'], [class*='sui-agent-orb']" },
	],
};
