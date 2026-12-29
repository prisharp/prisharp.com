export default {
	id: "fides",
	name: "Fides",
	website: "https://www.ethyca.com",
	category: "Cookie consent",
	signals: [
		{ js: "Fides.fides_meta" },
		{ resource: /\/\/[\w.-]+\.fides-cdn\.ethyca\.com\/fides\.js/ },
	],
};
