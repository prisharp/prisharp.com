export default {
	id: "redo",
	name: "Redo",
	website: "https://redo.com",
	category: "E-commerce",
	// returns and package protection, from the hosts its Shopify app loads
	signals: [{ resource: /\/\/shopify-(?:extension|cdn)\.getredo\.com\// }],
};
