export default {
	id: "wp-armour",
	name: "WP Armour",
	website: "https://wordpress.org/plugins/honeypot/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{
			resource:
				/\/wp-content\/plugins\/(?:honeypot|wp-armour-extended)\/includes\//,
		},
	],
};
