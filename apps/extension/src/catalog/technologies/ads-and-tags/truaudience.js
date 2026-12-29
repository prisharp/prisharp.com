export default {
	id: "truaudience",
	name: "TransUnion TruAudience",
	website: "https://www.transunion.com/solution/truaudience",
	category: "Ads & tags",
	signals: [
		// the tag of Neustar, which it bought; the pixels on its hosts are syncs
		{ resource: /\/\/js\.agkn\.com\/prod\/v\d+\/tag\.js/ },
		{ resource: /\/\/aa\.agkn\.com\/adscores\/g\.js/ },
	],
};
