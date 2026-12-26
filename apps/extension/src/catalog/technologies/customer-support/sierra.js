export default {
	id: "sierra",
	name: "Sierra",
	website: "https://sierra.ai",
	category: "Customer support",
	signals: [
		{ resource: /\/\/sierra\.chat\/(?:agent|web-sdk)\// },
		{ js: "__SIERRA_WEB_SDK_EMBED_HOST__" },
	],
};
