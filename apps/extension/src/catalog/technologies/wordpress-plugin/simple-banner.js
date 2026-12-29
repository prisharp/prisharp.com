export default {
	id: "simple-banner",
	name: "Simple Banner",
	website: "https://wordpress.org/plugins/simple-banner/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/simple-banner\// }],
};
