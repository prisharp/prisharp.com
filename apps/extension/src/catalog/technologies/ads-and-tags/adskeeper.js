export default {
	id: "adskeeper",
	name: "Adskeeper",
	website: "https://www.adskeeper.com",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/jsc\.adskeeper\.com\/site\/\d+\.js/ },
		{ resource: /\/\/a\.adskeeper\.com\/mgsensor\.js/ },
	],
};
