export default {
	id: "plone",
	name: "Plone",
	website: "https://plone.org",
	category: "CMS",
	signals: [
		{ meta: ["generator", /^Plone(?: (\d[\d.]*))? - https?:\/\/plone\./] },
		{ header: ["x-cache-rule", /^plone\./] },
		{ resource: /\/\+\+plone\+\+/ },
	],
};
