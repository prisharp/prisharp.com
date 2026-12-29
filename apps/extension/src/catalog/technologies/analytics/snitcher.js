export default {
	id: "snitcher",
	name: "Snitcher",
	website: "https://www.snitcher.com",
	category: "Analytics",
	signals: [
		{ resource: /\/\/cdn\.snitcher\.com\/releases\// },
		{ resource: /\/\/snid\.snitcher\.com\/\d+\.js/ },
	],
};
