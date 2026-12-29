export default {
	id: "nofraud",
	name: "Wyllo",
	website: "https://wyllo.ai",
	category: "Bot protection",
	signals: [
		// served from NoFraud, its name before
		{ resource: /\/\/services\.nofraud\.com\/js\/device\.js/ },
	],
};
