export default {
	id: "smush",
	name: "Smush",
	website: "https://wpmudev.com/project/wp-smush-pro/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/(?:wp-smushit|wp-smush-pro)\// },
	],
};
