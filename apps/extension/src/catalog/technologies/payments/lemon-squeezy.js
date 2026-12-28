export default {
	id: "lemon-squeezy",
	name: "Lemon Squeezy",
	website: "https://www.lemonsqueezy.com",
	category: "Payments",
	icon: "lemonsqueezy",
	ending: {
		label: "Shutting down",
		date: "2027-03-31",
		source: "https://docs.lemonsqueezy.com/migration/faq",
	},
	signals: [
		{
			resource:
				/app\.lemonsqueezy\.com\/js\/lemon\.js|assets\.lemonsqueezy\.com\/lemon\.js/,
		},
		{ js: "LemonSqueezy" },
	],
};
