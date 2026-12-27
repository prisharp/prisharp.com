export default {
	id: "tablepress",
	name: "TablePress",
	website: "https://tablepress.org",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// its own files, not the library it ships beside them
		{
			resource:
				/\/wp-content\/plugins\/tablepress(?:-premium)?\/(?![^?]*datatables)/,
		},
		{ resource: /\/wp-content\/tablepress-(?:combined|custom)\.min\.css/ },
	],
};
