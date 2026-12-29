export default {
	id: "enlighter",
	name: "Enlighter",
	website: "https://wordpress.org/plugins/enlighter/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/enlighter\// }],
};
