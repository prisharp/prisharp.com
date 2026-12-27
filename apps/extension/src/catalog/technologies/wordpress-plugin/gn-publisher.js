export default {
	id: "gn-publisher",
	name: "GN Publisher",
	website: "https://gnpublisher.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/gn-publisher\// }],
};
