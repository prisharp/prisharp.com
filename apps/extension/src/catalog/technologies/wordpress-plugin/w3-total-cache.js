export default {
	id: "w3-total-cache",
	name: "W3 Total Cache",
	website: "https://www.boldgrid.com/w3-total-cache/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/w3-total-cache\// },
		// the folder it keeps the files it combines in
		{ resource: /\/wp-content\/cache\/minify\// },
	],
};
