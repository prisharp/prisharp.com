export default {
	id: "beusable",
	name: "Beusable",
	website: "https://www.beusable.net",
	category: "Analytics",
	signals: [
		{
			resource:
				/\/\/\w*(?:rum|script)\.beusable\.net\/(?:load\/|ba(?:rum)?\.|rum\.)/,
		},
	],
};
