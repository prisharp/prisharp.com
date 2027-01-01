export default {
	id: "froomle",
	name: "Froomle",
	website: "https://www.froomle.ai",
	category: "Analytics",
	// it picks the articles each reader is shown
	signals: [
		{ resource: /\/\/[\w-]+\.froomle\.com\/api\// },
		{ resource: /\/@froomle\/frontend-sdk@/ },
	],
};
