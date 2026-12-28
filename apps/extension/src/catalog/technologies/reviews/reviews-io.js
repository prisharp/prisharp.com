export default {
	id: "reviews-io",
	name: "REVIEWS.io",
	website: "https://www.reviews.io",
	category: "Reviews",
	// its widgets and reviews, or the settings of its Shopify app
	signals: [
		{ resource: /\/\/(?:widget|assets|api)\.reviews\.(?:io|co\.uk)\// },
		{ js: "reviewsIoStore" },
	],
};
