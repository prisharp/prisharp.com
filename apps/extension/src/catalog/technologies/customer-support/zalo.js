export default {
	id: "zalo",
	name: "Zalo",
	website: "https://developers.zalo.me/docs/social/zalo-chat-widget",
	category: "Customer support",
	signals: [
		// its chat widget and its share and follow buttons load the same script
		{ resource: /\/\/sp\.zalo\.me\/plugins\/sdk\.js/ },
	],
};
