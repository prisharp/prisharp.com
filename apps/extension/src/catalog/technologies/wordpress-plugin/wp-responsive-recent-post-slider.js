export default {
	id: "wp-responsive-recent-post-slider",
	name: "WP Responsive Recent Post Slider",
	website: "https://wordpress.org/plugins/wp-responsive-recent-post-slider/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/wp-responsive-recent-post-slider\// },
	],
};
