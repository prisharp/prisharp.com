export default {
	id: "wp-sentry",
	name: "Sentry for WordPress",
	website: "https://wordpress.org/plugins/wp-sentry-integration/",
	category: "WordPress plugin",
	icon: "sentry",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/wp-sentry-integration\// }],
};
