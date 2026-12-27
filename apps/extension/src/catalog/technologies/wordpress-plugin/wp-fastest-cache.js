export default {
	id: "wp-fastest-cache",
	name: "WP Fastest Cache",
	website: "https://www.wpfastestcache.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/wp-fastest-cache(?:-premium)?\// },
		// the folder it keeps the files it combines in
		{ resource: /\/wp-content\/cache\/wpfc-minified\// },
	],
};
