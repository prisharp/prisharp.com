export default {
	id: "recurly-engage",
	name: "Recurly Engage",
	website: "https://recurly.com/product/engage/",
	category: "Forms & scheduling",
	signals: [
		// served from Redfast, its name before
		{ resource: /\/\/[\w-]+\.redfastlabs\.com\/assets\/redfast\.js/ },
	],
};
