export default {
	id: "gliderjs",
	name: "Glider.js",
	website: "https://nickpiscitelli.github.io/Glider.js/",
	npm: "glider-js",
	category: "UI widget",
	signals: [
		{ js: "Glider", weight: 50 },
		{ classes: ["glider-track"], weight: 50 },
		{ resource: /\/glider(?:\.min)?\.js|\/glider-js@/, weight: 50 },
	],
};
