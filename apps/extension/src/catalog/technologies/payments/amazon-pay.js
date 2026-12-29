export default {
	id: "amazon-pay",
	name: "Amazon Pay",
	website: "https://pay.amazon.com",
	category: "Payments",
	brand: "amazon",
	signals: [
		{ resource: /\/\/static-\w+\.payments-amazon\.com\/checkout\.js/ },
		{ js: "amazonPayInterface" },
	],
};
