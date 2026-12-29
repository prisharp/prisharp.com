export default {
	id: "sovrn",
	name: "Sovrn",
	website: "https://www.sovrn.com",
	category: "Ads & tags",
	signals: [
		// its affiliate links tag, once VigLink; its beacons and syncs come with any ad auction
		{ resource: /\/\/cdn\.viglink\.com\/api\/vglnk\.js/ },
	],
};
