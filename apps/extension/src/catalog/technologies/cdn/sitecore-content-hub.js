export default {
	id: "sitecore-content-hub",
	name: "Sitecore Content Hub",
	website: "https://www.sitecore.com/products/content-hub",
	category: "CDN",
	icon: "sitecore",
	// the image library beside the CMS, found with or without it
	signals: [
		{
			resource:
				/(?:\/\/|%2F%2F)[\w-]+\.sitecorecontenthub\.cloud(?:\/|%2F)api(?:\/|%2F)public(?:\/|%2F)content/,
		},
	],
};
