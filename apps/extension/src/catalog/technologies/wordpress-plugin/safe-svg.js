export default {
	id: "safe-svg",
	name: "Safe SVG",
	website: "https://wordpress.org/plugins/safe-svg/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/safe-svg\// }],
};
