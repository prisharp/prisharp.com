export default {
	id: "wp-consent-api",
	name: "WP Consent API",
	website: "https://wordpress.org/plugins/wp-consent-api/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/wp-consent-api\// }],
};
