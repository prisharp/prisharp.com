export default {
	id: "wp-popular-posts",
	name: "WP Popular Posts",
	website: "https://wordpress.org/plugins/wordpress-popular-posts/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/wordpress-popular-posts\// }],
};
