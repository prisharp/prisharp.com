export default {
	id: "snapsvg",
	name: "Snap.svg",
	website: "http://snapsvg.io",
	npm: "snapsvg",
	category: "JS library",
	signals: [
		{ js: "Snap.parsePathString" },
		{ js: "Snap.version", version: true, weight: 50 },
	],
};
