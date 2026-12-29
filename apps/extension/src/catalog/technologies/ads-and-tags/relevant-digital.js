export default {
	id: "relevant-digital",
	name: "Relevant Digital",
	website: "https://www.relevant-digital.com",
	category: "Ads & tags",
	signals: [
		// other wrappers keep a relevantDigital log of their own, without its modules
		{
			resource: /\/\/[\w-]+-cdn\.relevant-digital\.com\/static\/tags\/\w+\.js/,
		},
		{ js: "relevantDigital.moduleQueue" },
	],
};
