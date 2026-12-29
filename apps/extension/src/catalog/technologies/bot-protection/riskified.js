export default {
	id: "riskified",
	name: "Riskified",
	website: "https://www.riskified.com",
	category: "Bot protection",
	signals: [{ resource: /\/\/beacon\.riskified\.com\/\?/ }, { js: "RISKX" }],
};
