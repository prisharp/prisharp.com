export default {
	id: "roistat",
	name: "Roistat",
	website: "https://roistat.com",
	category: "Analytics",
	signals: [
		{ resource: /\/\/cllctr\.roistat\.com\/counter\.js/ },
		{ resource: /\/\/cloud\.roistat\.com\/api\/site\/1\.0\/\w+\// },
	],
};
