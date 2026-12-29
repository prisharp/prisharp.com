export default {
	id: "highlightjs",
	name: "highlight.js",
	website: "https://highlightjs.org",
	npm: "highlight.js",
	category: "JS library",
	signals: [
		{ js: "hljs.registerLanguage" },
		{ js: "hljs.versionString", version: true, weight: 50 },
	],
};
