export default {
	id: "instafeed",
	name: "Instafeed",
	website: "https://apps.shopify.com/instafeed",
	category: "UI widget",
	// the Instagram feed Mintt Studio makes for Shopify, which serves its
	// TikTok feed from the same hosts
	signals: [
		{
			resource:
				/\/\/(?:cdn|storage)\.nfcube\.com\/instafeed-|\/\/instafeed\.nfcube\.com\//,
		},
	],
};
