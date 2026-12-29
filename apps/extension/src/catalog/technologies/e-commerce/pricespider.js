export default {
	id: "pricespider",
	name: "Wayvia",
	website: "https://wayvia.com",
	category: "E-commerce",
	signals: [
		// served from PriceSpider, its name before
		{
			resource:
				/\/\/cdn\.pricespider\.com\/\d+\/(?:lib\/(?:[\d.]+\/)?ps-widget|\d+\/ps-utid)\.js/,
		},
	],
};
