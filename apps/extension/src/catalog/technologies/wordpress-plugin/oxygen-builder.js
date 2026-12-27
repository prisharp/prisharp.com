export default {
	id: "oxygen-builder",
	name: "Oxygen",
	website: "https://oxygenbuilder.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/oxygen\/component-framework\// },
	],
};
