export default {
	id: "playerjs",
	name: "PlayerJS",
	website: "https://playerjs.com",
	category: "Video player",
	signals: [
		// The builder at playerjs.com gives each site its own file, which sets
		// Playerjs. PlayerjsEvents is a function the site writes for it to call.
		{ js: "Playerjs", weight: 50 },
		{ js: "PlayerjsEvents", weight: 50 },
		{ resource: /\/playerjs\d*\.js/, weight: 50 },
	],
};
