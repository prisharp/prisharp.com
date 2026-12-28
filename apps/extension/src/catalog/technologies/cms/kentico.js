export default {
	id: "kentico",
	name: "Kentico",
	website: "https://www.kentico.com",
	category: "CMS",
	signals: [
		{ resource: /\/Kentico\.(?:Content\.Web\.Rcl|Resource|Activities)\// },
		{ resource: /\/CMSPages\/GetResource\.ashx/ },
		// its media library: a folder for each file, named for its id
		{ resource: /\/getmedia\/[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\//i },
	],
};
