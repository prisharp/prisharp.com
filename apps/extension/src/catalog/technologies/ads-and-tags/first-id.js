export default {
	id: "first-id",
	name: "First-id",
	website: "https://www.first-id.fr",
	category: "Ads & tags",
	signals: [
		// not the loader The Moneytizer brings along
		{
			resource: /\/\/cdn\.first-id\.fr\/sdk\/loader\/loader(?:-flex)?\.min\.js/,
		},
	],
};
