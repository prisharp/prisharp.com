export default {
	id: "vbulletin",
	name: "vBulletin",
	website: "https://www.vbulletin.com",
	category: "CMS",
	signals: [
		{ meta: ["generator", /^vBulletin (\d[\d.]*)/] },
		{ resource: /\/clientscript\/vbulletin_(?:global|important)\.(?:js|css)/ },
	],
};
