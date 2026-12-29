export default {
	id: "upscore",
	name: "Upscore",
	website: "https://upscore.com",
	category: "Analytics",
	signals: [
		{ resource: /\/\/(?:files|hl)\.upscore\.com\/(?:async|config)\// },
		{ js: "upScore.config" },
	],
};
