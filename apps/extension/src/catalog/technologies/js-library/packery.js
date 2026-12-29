export default {
	id: "packery",
	name: "Packery",
	website: "https://packery.metafizzy.co",
	npm: "packery",
	category: "JS library",
	unless: [{ resource: /\/\/(?:[\w-]+\.)*juicer\.io\// }],
	signals: [
		// Juicer's feed widget carries a copy
		{ js: "Packery.defaults" },
	],
};
