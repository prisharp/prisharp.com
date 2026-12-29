export default {
	id: "web-analytics-italia",
	name: "Web Analytics Italia",
	website: "https://webanalytics.italia.it",
	category: "Analytics",
	implies: ["matomo"],
	signals: [
		{ resource: /\/\/ingestion\.webanalytics\.italia\.it\/matomo\.js/ },
	],
};
