export default {
	id: "8bitcn-ui",
	name: "8bitcn/ui",
	website: "https://www.8bitcn.com",
	category: "Component library",
	// ports to other frameworks write the same names
	requires: ["react"],
	signals: [
		// the name its components now give their border
		{ dom: "[data-pixel-border]" },
		// the thick edges it draws around a component, as separate elements in
		// its earlier ones
		{
			dom: "[class~='border-x-6'][class~='dark:border-ring'], [class~='border-y-6'][class~='dark:border-ring']",
		},
	],
};
