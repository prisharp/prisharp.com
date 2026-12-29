export default {
	id: "wpconsent",
	name: "WPConsent",
	website: "https://wpconsent.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{
			resource:
				/\/wp-content\/plugins\/(?:wpconsent-premium|wpconsent-cookies-banner-privacy-suite)\//,
		},
	],
};
