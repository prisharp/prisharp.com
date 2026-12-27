export default {
	id: "wp-optimize",
	name: "WP-Optimize",
	website: "https://teamupdraft.com/wp-optimize/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/wp-optimize(?:-premium)?\// },
		// the folder it keeps the files it combines in
		{ resource: /\/wp-content\/cache\/wpo-minify\// },
	],
};
