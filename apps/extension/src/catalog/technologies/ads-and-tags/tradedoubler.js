export default {
	id: "tradedoubler",
	name: "Tradedoubler",
	website: "https://www.tradedoubler.com",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/swrap\.tradedoubler\.com\/wrap\?id=/ },
		{ resource: /\/\/svht\.tradedoubler\.com\/tr_sdk\.js/ },
		{ resource: /\/\/hst\.tradedoubler\.com\/file\/\d+\/[\w-]+\.js/ },
	],
};
