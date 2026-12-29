export default {
	id: "remotion",
	name: "Remotion",
	website: "https://www.remotion.dev",
	npm: "remotion",
	category: "Video player",
	implies: ["react"],
	signals: [
		// the version it sets as it loads, and what its player sets
		{ js: "remotion_imported", version: true },
		{ js: "remotion_isPlayer" },
	],
};
