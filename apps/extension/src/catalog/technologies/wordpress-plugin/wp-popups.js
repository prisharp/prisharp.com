export default {
	id: "wp-popups",
	name: "WP Popups",
	website: "https://wppopups.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/wp-popups-lite\// }],
};
