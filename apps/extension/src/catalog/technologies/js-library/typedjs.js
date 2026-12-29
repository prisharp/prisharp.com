export default {
	id: "typedjs",
	name: "Typed.js",
	website: "https://mattboldt.com/demos/typed-js/",
	npm: "typed.js",
	category: "JS library",
	signals: [
		{ js: "Typed", weight: 50 },
		{ classes: ["typed-cursor"], weight: 50 },
		{ resource: /\/typed(?:\.umd)?(?:\.min)?\.js|\/typed\.js@/, weight: 50 },
		{ js: "Typed.prototype.backspace", weight: 50 },
		{ js: "Typed.new" },
	],
};
