export default {
	id: "infonline",
	name: "INFOnline",
	website: "https://www.infonline.de",
	category: "Analytics",
	signals: [
		// served from a subdomain of the site
		{ js: "iom.setMultiIdentifier" },
		{ resource: /\/iomm\/latest\/(?:manager|bootstrap)\// },
	],
};
