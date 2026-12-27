export default {
	id: "advanced-ads",
	name: "Advanced Ads",
	website: "https://wpadvancedads.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/advanced-ads(?:-pro|-tracking)?\// },
	],
};
