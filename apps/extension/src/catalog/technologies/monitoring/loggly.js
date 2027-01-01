export default {
	id: "loggly",
	name: "Loggly",
	website: "https://www.loggly.com",
	category: "Monitoring",
	signals: [
		{ resource: /\/\/cloudfront\.loggly\.com\/js\/loggly\.tracker/ },
		{ resource: /\/\/logs-\d+\.loggly\.com\/inputs\// },
		{ js: "LogglyTracker" },
	],
};
