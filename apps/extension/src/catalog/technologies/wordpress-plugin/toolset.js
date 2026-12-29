export default {
	id: "toolset",
	name: "Toolset",
	website: "https://toolset.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// its Views plugin
		{ resource: /\/wp-content\/plugins\/wp-views\// },
	],
};
