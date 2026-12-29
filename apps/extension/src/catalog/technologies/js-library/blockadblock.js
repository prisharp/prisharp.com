export default {
	id: "blockadblock",
	name: "BlockAdBlock",
	website: "https://github.com/sitexw/BlockAdBlock",
	npm: "blockadblock",
	category: "JS library",
	unless: [
		{ js: "BlockAdBlock.onDetected" },
		{ resource: /\/\/www\.npttech\.com\/advertising\.js/ },
	],
	signals: [
		// Piano's advertising.js sets both names to an object, with onDetected on
		// BlockAdBlock itself
		{ js: "BlockAdBlock", weight: 50 },
		{ js: "blockAdBlock.onNotDetected", weight: 50 },
	],
};
