export default {
	id: "acquia-web-governance",
	name: "Acquia Web Governance",
	website: "https://www.acquia.com/products/acquia-web-governance",
	category: "Analytics",
	signals: [
		// the scripts of Monsido, its earlier name
		{ resource: /\/\/(?:app-script|heatmaps)\.monsido\.com\/v\d+\// },
		{ resource: /\/\/cdn\.monsido\.com\/tool\/javascripts\// },
		{ js: "_monsido" },
	],
};
