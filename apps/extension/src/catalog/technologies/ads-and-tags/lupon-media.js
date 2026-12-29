export default {
	id: "lupon-media",
	name: "Lupon Media",
	website: "https://luponmedia.com",
	category: "Ads & tags",
	signals: [
		// adxbid.info is its host for publishers' ad scripts
		{ resource: /\/\/adxbid\.info\/[\w.-]+\.js/ },
	],
};
