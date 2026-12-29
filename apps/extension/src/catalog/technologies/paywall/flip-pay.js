export default {
	id: "flip-pay",
	name: "Flip-Pay",
	website: "https://www.flip-pay.com",
	category: "Paywall",
	signals: [
		{ resource: /\/\/cdn\.flip-pay\.com\/(?:clients\/\w+\/)?flip-pay\.js/ },
	],
};
