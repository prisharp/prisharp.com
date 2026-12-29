export default {
	id: "f5-big-ip-waf",
	name: "F5 WAF for BIG-IP",
	website: "https://www.f5.com/products/big-ip-services/waf-for-big-ip",
	category: "Bot protection",
	signals: [
		// the settings of the check it runs before a page, with its /TSPD/ paths
		{ js: "bobcmn" },
	],
};
