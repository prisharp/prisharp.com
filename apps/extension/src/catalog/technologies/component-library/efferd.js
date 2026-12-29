export default {
	id: "efferd",
	name: "Efferd",
	website: "https://efferd.com",
	category: "Component library",
	requires: ["tailwind"],
	signals: [
		// the full-width line between its blocks: it leaves no name of its own
		{
			dom: "[data-contained][class*='data-[contained=false]:w-screen']",
		},
	],
};
