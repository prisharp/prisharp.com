export default {
	id: "autoptimize",
	name: "Autoptimize",
	website: "https://autoptimize.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/autoptimize\// },
		// the folder it keeps the files it combines in
		{ resource: /\/wp-content\/cache\/autoptimize\// },
	],
};
