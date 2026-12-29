export default {
	id: "clickadu",
	name: "Clickadu",
	website: "https://www.clickadu.com",
	category: "Ads & tags",
	signals: [
		// what its ad code sets, whichever of its many hosts it came from; zfgloadedpopup alone is also Monetag's
		{ js: "zfgcodeloadedonclick" },
		{ js: "zfgcodeloadedbanner" },
		{ resource: /\/\/\w+\.clickadu\.net\/bn\.js/ },
	],
};
