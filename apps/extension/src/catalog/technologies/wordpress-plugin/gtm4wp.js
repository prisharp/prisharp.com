export default {
	id: "gtm4wp",
	name: "GTM4WP",
	website: "https://gtm4wp.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/duracelltomi-google-tag-manager\// },
		{ js: "gtm4wp_datalayer_name" },
	],
};
