export default {
	id: "report-uri",
	name: "Report URI",
	website: "https://report-uri.com",
	category: "Monitoring",
	// where the browser sends what the site's security policy blocked
	signals: [
		{ resource: /\/\/[\w-]+\.report-uri\.com\/(?:r|a)\// },
		{ header: ["content-security-policy", /\.report-uri\.com\/(?:r|a)\//] },
		{
			header: [
				"content-security-policy-report-only",
				/\.report-uri\.com\/(?:r|a)\//,
			],
		},
		{ header: ["report-to", /\.report-uri\.com\/(?:r|a)\//] },
	],
};
