export default {
	id: "kargo",
	name: "Kargo",
	website: "https://www.kargo.com",
	category: "Ads & tags",
	signals: [
		// the queue a site keeps for its Spotlight ads; its bids come with any ad auction
		{ js: "kargoSpotlight.cmd" },
	],
};
