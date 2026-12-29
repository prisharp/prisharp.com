export default {
	id: "protobufjs",
	name: "protobuf.js",
	website: "https://protobufjs.github.io/protobuf.js/",
	npm: "protobufjs",
	category: "JS library",
	unless: [{ resource: /\/bitrix\/js\// }],
	signals: [
		// Bitrix loads its own copy on the sites it runs
		{ js: "protobuf.BufferReader" },
		{ js: "protobuf", weight: 50 },
		{ resource: /\/protobuf(?:\.min)?(?:\.\w+)?\.js/, weight: 50 },
	],
};
