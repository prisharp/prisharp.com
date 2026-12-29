export default {
	id: "jetsearch",
	name: "JetSearch",
	website: "https://crocoblock.com/plugins/jetsearch/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/jet-search\// }],
};
