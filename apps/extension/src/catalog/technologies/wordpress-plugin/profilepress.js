export default {
	id: "profilepress",
	name: "ProfilePress",
	website: "https://profilepress.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// WP User Avatar before
		{ resource: /\/wp-content\/plugins\/wp-user-avatar\// },
	],
};
