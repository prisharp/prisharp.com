export default {
	id: "cult-ui",
	name: "Cult UI",
	website: "https://www.cult-ui.com",
	category: "Component library",
	// ports to other frameworks write the same names
	requires: ["react"],
	signals: [
		// slot names only Cult UI writes. Its cards carry no name on the page.
		{
			dom: "[data-slot='pixel-heading'], [data-slot='pixel-heading-label'], [data-slot^='agent-suggest-']",
		},
	],
};
