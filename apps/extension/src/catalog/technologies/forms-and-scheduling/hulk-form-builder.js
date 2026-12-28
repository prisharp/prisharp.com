export default {
	id: "hulk-form-builder",
	name: "Hulk Form Builder",
	website: "https://www.hulkapps.com/products/shopify-form-builder-app",
	category: "Forms & scheduling",
	// its Shopify app, or the script it loaded before that
	signals: [
		{ resource: /\/\/formbuilder\.hulkapps\.com\// },
		{ js: "hulkFormBuilder" },
	],
};
