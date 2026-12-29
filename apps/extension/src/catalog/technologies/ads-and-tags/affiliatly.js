export default {
	id: "affiliatly",
	name: "Affiliatly",
	website: "https://www.affiliatly.com",
	category: "Ads & tags",
	signals: [
		{
			resource:
				/\/\/(?:static|www)\.affiliatly\.com\/[\w./-]+\.js\?affiliatly_code=/,
		},
	],
};
