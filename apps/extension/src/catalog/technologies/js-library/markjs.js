export default {
	id: "markjs",
	name: "mark.js",
	website: "https://markjs.io",
	npm: "mark.js",
	category: "JS library",
	signals: [
		// Its jQuery build hands jQuery back as Mark. Eye-Able sets a bare Mark too.
		{ js: "Mark.fn.jquery" },
		{ js: "Mark", weight: 50 },
		{ resource: /\/(?:jquery\.)?mark(?:\.es6)?(?:\.min)?\.js/, weight: 50 },
	],
};
