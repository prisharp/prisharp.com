export default {
	id: "termsfeed",
	name: "TermsFeed",
	website: "https://www.termsfeed.com",
	category: "Cookie consent",
	signals: [
		{ resource: /\/\/cdn\.termsfeedtag\.com\/plugins\// },
		{ resource: /\/\/www\.termsfeed\.com\/public\/cookie-consent\// },
		{ js: "termsfeed_privacy_consent" },
	],
};
