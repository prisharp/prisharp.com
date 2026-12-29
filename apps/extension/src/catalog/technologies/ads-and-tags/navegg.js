export default {
	id: "navegg",
	name: "Navegg",
	website: "https://www.navegg.com",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/tag\.navdmp\.com\/(?:universal\.min|tm\d+)\.js/ },
		{ js: "naveggReady" },
	],
};
