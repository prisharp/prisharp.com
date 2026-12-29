export default {
	id: "meta-pixel-for-wordpress",
	name: "Meta pixel for WordPress",
	website: "https://wordpress.org/plugins/official-facebook-pixel/",
	category: "WordPress plugin",
	icon: "meta",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/official-facebook-pixel\// }],
};
