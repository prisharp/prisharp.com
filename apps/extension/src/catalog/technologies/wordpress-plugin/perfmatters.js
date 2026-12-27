export default {
	id: "perfmatters",
	name: "Perfmatters",
	website: "https://perfmatters.io",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/perfmatters\// },
		// the folder it keeps fonts and styles in
		{ resource: /\/wp-content\/cache\/perfmatters\// },
	],
};
