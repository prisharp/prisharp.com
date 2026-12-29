export default {
	id: "yieldbird",
	name: "Yieldbird",
	website: "https://yieldbird.com",
	category: "Ads & tags",
	signals: [
		{ js: "Yieldbird.cmd" },
		{ resource: /\/\/cdn\.qwtag\.com\/[\w-]+\/qw\.js/ },
	],
};
