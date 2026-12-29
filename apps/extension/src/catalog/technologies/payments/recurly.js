export default {
	id: "recurly",
	name: "Recurly",
	website: "https://recurly.com",
	category: "Payments",
	signals: [
		{ resource: /\/\/js\.recurly\.com\/v\d+\/recurly\.js/ },
		{ js: "recurly.AlternativePaymentMethods" },
	],
};
