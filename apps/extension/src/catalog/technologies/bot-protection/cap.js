export default {
	id: "cap",
	name: "Cap",
	website: "https://capjs.js.org",
	category: "Bot protection",
	signals: [
		// where a site that hosts it tells its widget to find its solver
		{ js: "CAP_CUSTOM_WASM_URL" },
	],
};
