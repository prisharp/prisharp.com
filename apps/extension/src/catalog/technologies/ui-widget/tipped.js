export default {
	id: "tipped",
	name: "Tipped",
	website: "https://www.tippedjs.com",
	npm: "@staaky/tipped",
	category: "UI widget",
	implies: ["jquery"],
	signals: [
		{ js: "Tipped.setStartingZIndex" },
		{ js: "Tipped.version", version: true, weight: 50 },
	],
};
