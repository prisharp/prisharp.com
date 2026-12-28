export default {
	id: "getsitecontrol",
	name: "Getsitecontrol",
	website: "https://getsitecontrol.com",
	category: "Forms & scheduling",
	// popups and forms, from its own hosts, or the countdown timer of its
	// Shopify app
	signals: [
		{ resource: /\/\/(?:l|s2|st|widgets)\.getsitecontrol\.com\// },
		{ js: "GSC_COUNTDOWN_WIDGETS" },
	],
};
