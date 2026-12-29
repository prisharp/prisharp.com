export default {
	id: "supership",
	name: "Supership",
	website: "https://supership.jp",
	category: "Ads & tags",
	signals: [
		// its Ad Generation tag for publishers, and the ScaleOut tags for advertisers
		{ resource: /\/\/i\.socdm\.com\/sdk\/js\/adg-script-loader\.js/ },
		{ resource: /\/\/i\.socdm\.com\/s\/so_sg\.js/ },
		{ resource: /\/\/tg\.socdm\.com\/sa\/js\?said=/ },
	],
};
