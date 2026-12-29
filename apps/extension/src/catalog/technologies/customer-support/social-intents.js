export default {
	id: "social-intents",
	name: "Social Intents",
	website: "https://www.socialintents.com",
	category: "Customer support",
	signals: [
		{
			resource:
				/\/\/www\.socialintents\.com\/api\/chat\/(?:siwidget|socialintents)\.[\d.]+\.js/,
		},
	],
};
