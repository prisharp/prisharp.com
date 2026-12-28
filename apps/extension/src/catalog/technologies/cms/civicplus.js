export default {
	id: "civicplus",
	name: "CivicPlus",
	website: "https://www.civicplus.com",
	category: "CMS",
	signals: [
		// where it keeps a site's images, each by its number
		{ resource: /\/ImageRepository\/Document\?documentID=\d+/i },
	],
};
