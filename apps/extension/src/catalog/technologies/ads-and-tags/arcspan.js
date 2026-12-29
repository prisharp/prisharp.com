export default {
	id: "arcspan",
	name: "ArcSpan",
	website: "https://arcspan.com",
	category: "Ads & tags",
	signals: [
		{ js: "aspan_extern._arcspanDelivered" },
		{ resource: /\/\/silo\d+\.p7cloud\.net\/as\d*\.js/ },
	],
};
