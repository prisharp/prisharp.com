export default {
	id: "appier",
	name: "Appier",
	website: "https://www.appier.com",
	category: "Email & push",
	signals: [
		// its tag for advertisers, and its web push
		{ resource: /\/\/jscdn\.appier\.net\/aa\.js/ },
		{ resource: /\/\/\w+\.c\.appier\.net\/pb\/\w+\/pb\.js/ },
	],
};
