export default {
	id: "index-exchange",
	name: "Index Exchange",
	website: "https://www.indexexchange.com",
	category: "Ads & tags",
	signals: [
		// the library it writes for a publisher; its bids and syncs come with any ad auction
		{ resource: /\/\/js-sec\.indexww\.com\/ht\/p\/\d+-\d+\.js/ },
	],
};
