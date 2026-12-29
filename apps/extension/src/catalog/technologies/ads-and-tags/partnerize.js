export default {
	id: "partnerize",
	name: "Partnerize",
	website: "https://partnerize.com",
	category: "Ads & tags",
	signals: [
		// its tag for advertisers, still on the host of Pepperjam, which it bought
		{ resource: /\/\/container\.pepperjam\.com\/\d+\.js/ },
	],
};
