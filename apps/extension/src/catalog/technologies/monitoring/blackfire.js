export default {
	id: "blackfire",
	name: "Blackfire",
	website: "https://www.blackfire.io",
	category: "Monitoring",
	signals: [
		{
			resource:
				/\/\/(?:[\w-]+\.)+observability-pipeline\.blackfire\.io\/js\/probe\.js/,
		},
	],
};
