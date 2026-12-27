export default {
	id: "max-mega-menu",
	name: "Max Mega Menu",
	website: "https://www.megamenu.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// its own files, not the library it ships beside them
		{ resource: /\/wp-content\/plugins\/megamenu(?:-pro)?\/(?!icons\/)/ },
		// the folder it writes its styles to
		{ resource: /\/wp-content\/uploads\/(?:sites\/\d+\/)?maxmegamenu\// },
	],
};
