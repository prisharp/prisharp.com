export default {
	id: "adobe-advertising",
	name: "Adobe Advertising",
	website: "https://business.adobe.com/products/advertising.html",
	category: "Ads & tags",
	brand: "adobe",
	signals: [
		// the advertiser's tag; its syncs are called by many other companies
		{
			resource:
				/\/\/www\.everestjs\.net\/static\/(?:le\/last-event-tag-[\w.-]+|id5-api)\.js/,
		},
	],
};
