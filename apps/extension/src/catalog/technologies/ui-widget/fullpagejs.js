export default {
	id: "fullpagejs",
	name: "fullPage.js",
	website: "https://alvarotrigo.com/fullPage/",
	npm: "fullpage.js",
	category: "UI widget",
	signals: [
		{ js: "fullpage", weight: 50 },
		{ classes: ["fp-enabled", "fullpage-wrapper"], min: 1, weight: 50 },
		{ js: "fullpage_api" },
		{ resource: /\/(?:jquery\.)?fullpage(?:\.extensions)?(?:\.min)?\.js/i },
	],
};
