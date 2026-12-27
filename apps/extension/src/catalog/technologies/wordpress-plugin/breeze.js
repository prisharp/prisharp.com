export default {
	id: "breeze",
	name: "Breeze",
	website: "https://wordpress.org/plugins/breeze/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/breeze\// },
		// the folder it keeps the files it combines in
		{ resource: /\/wp-content\/cache\/breeze-minification\// },
	],
};
