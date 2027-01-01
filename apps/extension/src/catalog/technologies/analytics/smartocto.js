export default {
	id: "smartocto",
	name: "Smartocto",
	website: "https://smartocto.com",
	category: "Analytics",
	// its newsroom analytics script, and where Content Insights, which merged
	// into it, still counts readers
	signals: [
		{
			resource:
				/\/\/tentacles\.smartocto\.com\/ten\/|\/\/tracker\.smartocto\.com\/insights\.js/,
		},
		{ resource: /\/\/ingestion\.contentinsights\.com\/[ap]\?/ },
	],
};
