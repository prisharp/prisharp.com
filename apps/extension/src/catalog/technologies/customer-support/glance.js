export default {
	id: "glance",
	name: "Glance",
	website: "https://www.glance.cx",
	category: "Customer support",
	signals: [
		{ resource: /\/\/(?:www|storage)\.glancecdn\.net\/cobrowse\// },
		{ js: "GLANCE.VERSION" },
	],
};
