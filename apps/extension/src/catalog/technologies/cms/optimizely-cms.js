export default {
	id: "optimizely-cms",
	name: "Optimizely CMS",
	website: "https://www.optimizely.com/products/content-management/",
	category: "CMS",
	icon: "optimizely",
	signals: [
		// the folders for files shared by every page, and for one page's own,
		// named for its id
		{ resource: /^https?:\/\/[^/]+\/(?:[^?#]+\/)?globalassets\// },
		{ resource: /\/contentassets\/[0-9a-f]{32}\// },
		// its search, from when it was called Episerver
		{ resource: /\/epi-util\/find\.js/ },
	],
};
