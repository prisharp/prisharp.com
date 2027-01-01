export default {
	id: "consentmo",
	name: "Consentmo",
	website: "https://www.consentmo.com",
	category: "Cookie consent",
	signals: [
		{ js: "Consentmo.sdkVersion" },
		{ resource: /\/\/app\.consentmo\.com\// },
		{ resource: /\/\/gdprcdn\.b-cdn\.net\/[^?#]*\.consentmo\.js/ },
	],
};
