export default {
	id: "wp-rss-aggregator",
	name: "WP RSS Aggregator",
	website: "https://www.wprssaggregator.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/wp-rss-aggregator\// }],
};
