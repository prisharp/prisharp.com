export default {
	id: "koala",
	name: "Koala",
	website: "https://getkoala.com",
	category: "Analytics",
	ending: {
		label: "Shutting down",
		date: "2025-09-30",
		source: "https://getkoala.com/",
	},
	signals: [{ resource: /\/\/cdn\.getkoala\.com\/v1\/[\w-]+\/sdk\.js/ }],
};
