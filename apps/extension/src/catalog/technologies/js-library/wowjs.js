export default {
	id: "wowjs",
	name: "WOW.js",
	website: "https://wowjs.uk",
	npm: "wowjs",
	category: "JS library",
	signals: [
		{ js: "WOW", weight: 50 },
		{ classes: ["wow"], weight: 50 },
		{ resource: /\/wow(?:\.min)?\.js/i, weight: 50 },
		{ js: "WOW.prototype.applyStyle", weight: 50 },
	],
};
