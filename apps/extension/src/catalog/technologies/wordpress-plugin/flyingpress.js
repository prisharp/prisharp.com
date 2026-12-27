export default {
	id: "flyingpress",
	name: "FlyingPress",
	website: "https://flyingpress.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/flying-press\// },
		// the folder it keeps its files in
		{ resource: /\/wp-content\/cache\/flying-press\// },
		{ header: ["x-flying-press-cache", /./] },
	],
};
