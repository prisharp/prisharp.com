export default {
	id: "slideout",
	name: "Slideout.js",
	website: "https://slideout.js.org",
	npm: "slideout",
	category: "UI widget",
	signals: [
		// It adds both classes itself, to the page and to the menu
		{ js: "Slideout", weight: 50 },
		{ classes: ["slideout-panel"], weight: 50 },
		{ classes: ["slideout-panel", "slideout-menu"], min: 2 },
		{ resource: /\/slideout(?:\.min)?\.js/, weight: 50 },
		{ js: "Slideout.prototype.enableTouch", weight: 50 },
	],
};
