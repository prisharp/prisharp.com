export default {
	id: "channel-talk",
	name: "Channel Talk",
	website: "https://channel.io",
	category: "Customer support",
	signals: [
		{ resource: /\/\/cdn\.channel\.io\/plugin\/ch-plugin-web\.js/ },
		{ resource: /\/\/api\.channel\.io\/front\// },
		{ js: "ChannelIO" },
	],
};
