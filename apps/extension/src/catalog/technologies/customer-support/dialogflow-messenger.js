export default {
	id: "dialogflow-messenger",
	name: "Dialogflow Messenger",
	website:
		"https://docs.cloud.google.com/dialogflow/cx/docs/concept/integration/dialogflow-messenger",
	category: "Customer support",
	brand: "google",
	signals: [
		{
			resource:
				/\/\/www\.gstatic\.com\/dialogflow-console\/fast\/(?:messenger\/bootstrap|df-messenger\/[\w/]+\/df-messenger)\.js/,
		},
	],
};
