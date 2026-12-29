export default {
	id: "flowplayer",
	name: "Flowplayer",
	website: "https://flowplayer.com",
	category: "Video player",
	signals: [
		{ js: "flowplayer.version", version: true, weight: 50 },
		{ js: "flowplayer.engines", weight: 50 },
		{ js: "flowplayer.addPlugin" },
	],
};
