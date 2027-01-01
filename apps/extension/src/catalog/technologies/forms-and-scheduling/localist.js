export default {
	id: "localist",
	name: "Localist",
	website: "https://www.localist.com",
	category: "Forms & scheduling",
	// the calendar of events
	signals: [
		{ resource: /\/\/localist-images\.azureedge\.net\// },
		{ resource: /\.enterprise\.localist\.com\// },
		{ dom: ".localist-widget" },
	],
};
