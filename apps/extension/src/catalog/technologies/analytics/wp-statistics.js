export default {
	id: "wp-statistics",
	name: "WP Statistics",
	website: "https://wp-statistics.com",
	category: "Analytics",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/wp-statistics\// }],
};
