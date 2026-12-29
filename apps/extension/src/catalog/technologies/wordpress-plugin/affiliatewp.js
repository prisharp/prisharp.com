export default {
	id: "affiliatewp",
	name: "AffiliateWP",
	website: "https://affiliatewp.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/affiliate-wp\// }],
};
