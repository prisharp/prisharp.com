export default {
	id: "wp-dark-mode",
	name: "WP Dark Mode",
	website: "https://wppool.dev/wp-dark-mode/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/wp-dark-mode\// }],
};
