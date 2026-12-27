export default {
	id: "siteorigin",
	name: "Page Builder by SiteOrigin",
	website: "https://siteorigin.com/page-builder/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/siteorigin-panels\// }],
};
