export default {
	id: "embedpress",
	name: "EmbedPress",
	website: "https://embedpress.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/embedpress\// }],
};
