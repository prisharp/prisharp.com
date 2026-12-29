export default {
	id: "blackbaud",
	name: "Blackbaud",
	website: "https://www.blackbaud.com",
	category: "Payments",
	signals: [
		{ resource: /\/\/sky\.blackbaudcdn\.net\/static\/[\w-]+-loader\// },
	],
};
