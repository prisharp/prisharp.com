export default {
	id: "bowser",
	name: "Bowser",
	website: "https://github.com/bowser-js/bowser",
	npm: "bowser",
	category: "JS library",
	signals: [
		// Its version is the browser's, so it isn't read
		{ js: "bowser._detect" },
		{ js: "bowser.BROWSER_MAP" },
	],
};
