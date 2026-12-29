export default {
	id: "a3-lazy-load",
	name: "a3 Lazy Load",
	website: "https://wordpress.org/plugins/a3-lazy-load/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/a3-lazy-load\// }],
};
