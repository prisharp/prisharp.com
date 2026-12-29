export default {
	id: "publishpress-taxonomies",
	name: "PublishPress Taxonomies",
	website: "https://publishpress.com/taxonomies/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// Simple Tags, then TaxoPress, before
		{ resource: /\/wp-content\/plugins\/simple-tags\// },
	],
};
