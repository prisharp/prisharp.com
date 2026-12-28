export default {
	id: "instocknotify",
	name: "InStockNotify",
	website: "https://www.instocknotify.com",
	category: "E-commerce",
	// back in stock emails for BigCommerce, from a script named after the shop
	signals: [
		{ resource: /\/\/instocknotify-[\w-]+(?:\.\w+)?\.azurefd\.net\// },
		{ js: "InStockNotifyApp" },
	],
};
