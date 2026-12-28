export default {
	id: "sitefinity",
	name: "Sitefinity",
	website: "https://www.progress.com/sitefinity-cms",
	category: "CMS",
	signals: [
		{ meta: ["generator", /^Sitefinity (\d[\d.]*)/] },
		{
			resource: /\/Frontend-Assembly\/(?:Telerik\.Sitefinity|SitefinityWebApp)/,
		},
	],
};
