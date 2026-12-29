export default {
	id: "ga-connector",
	name: "GA Connector",
	website: "https://gaconnector.com",
	category: "Ads & tags",
	signals: [
		{
			resource:
				/\/\/track(?:er)?\.gaconnector\.com\/gaconnector(?:-server)?\.js/,
		},
	],
};
