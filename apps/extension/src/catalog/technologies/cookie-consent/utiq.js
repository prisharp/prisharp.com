export default {
	id: "utiq",
	name: "Utiq",
	website: "https://utiq.com",
	category: "Cookie consent",
	signals: [
		// other ad scripts leave a Utiq listener of their own
		{ js: "Utiq.config" },
		{ js: "Utiq.API" },
		{ resource: /\/\/utiq\.[\w.-]+\/utiqLoader\.js/ },
	],
};
