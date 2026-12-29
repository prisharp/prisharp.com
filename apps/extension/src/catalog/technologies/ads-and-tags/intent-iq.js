export default {
	id: "intent-iq",
	name: "Intent IQ",
	website: "https://www.intentiq.com",
	category: "Ads & tags",
	signals: [
		// its agent script; its global also comes inside other ad companies' scripts
		{ resource: /\/\/agent\.intentiq\.com\/Agent\/[\w./-]+\.js/ },
	],
};
