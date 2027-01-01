export default {
	id: "econda",
	name: "econda",
	website: "https://www.econda.de",
	category: "Analytics",
	signals: [
		{ resource: /\/\/www\.econda-monitor\.de\/l\// },
		{ js: "emos3.emos_sid" },
		{ js: "emos3.defaults.siteid" },
	],
};
