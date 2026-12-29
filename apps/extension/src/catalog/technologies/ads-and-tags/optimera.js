export default {
	id: "optimera",
	name: "Optimera",
	website: "https://optimera.nyc",
	category: "Ads & tags",
	signals: [
		// its script is on a CloudFront address of its own
		{ js: "optimeraInsights" },
		{ resource: /\/\/d15kdpgjg3unno\.cloudfront\.net\/oPS\.js/ },
	],
};
