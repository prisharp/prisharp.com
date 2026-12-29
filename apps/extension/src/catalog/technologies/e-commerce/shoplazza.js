export default {
	id: "shoplazza",
	name: "Shoplazza",
	website: "https://www.shoplazza.com",
	category: "E-commerce",
	signals: [
		// a store's theme, and the page it shows when the store is closed
		{ resource: /\/\/static\.staticdj\.com\/(?:cuttlefish|themes)\// },
		{ resource: /\/\/assets(?:\.stg)?\.shoplazza\.com\/oss\/operation\// },
	],
};
