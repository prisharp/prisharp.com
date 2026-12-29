export default {
	id: "parsley",
	name: "Parsley",
	website: "https://parsleyjs.org",
	npm: "parsleyjs",
	category: "JS library",
	implies: ["jquery"],
	signals: [
		{ js: "Parsley.addValidator" },
		{ js: "Parsley.version", version: true, weight: 50 },
	],
};
