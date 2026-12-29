export default {
	id: "svg-support",
	name: "SVG Support",
	website: "https://wordpress.org/plugins/svg-support/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/svg-support\// }],
};
