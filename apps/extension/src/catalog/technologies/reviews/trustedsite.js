export default {
	id: "trustedsite",
	name: "TrustedSite",
	website: "https://www.trustedsite.com",
	category: "Reviews",
	// its trust badge, once McAfee SECURE
	signals: [
		{ js: "TrustedSite.config" },
		{ resource: /\/\/cdn\.ywxi\.net\/(?:meter|js|rpc)\// },
		{ resource: /\/\/cdn\.trustedsite\.com\/js\// },
	],
};
