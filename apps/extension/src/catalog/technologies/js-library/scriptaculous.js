export default {
	id: "scriptaculous",
	name: "script.aculo.us",
	website: "http://script.aculo.us",
	category: "JS library",
	implies: ["prototypejs"],
	signals: [
		{ js: "Scriptaculous.Version", version: true },
		{ js: "Effect.ScopedQueue" },
	],
};
