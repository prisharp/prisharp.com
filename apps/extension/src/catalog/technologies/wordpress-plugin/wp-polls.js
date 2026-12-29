export default {
	id: "wp-polls",
	name: "WP-Polls",
	website: "https://wordpress.org/plugins/wp-polls/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/wp-polls\// }],
};
