export default {
	id: "liferay",
	name: "Liferay",
	website: "https://www.liferay.com",
	category: "CMS",
	signals: [
		// sent empty when the site hides which edition it runs
		{
			header: [
				"liferay-portal",
				/^(?:Liferay [A-Za-z ]*(?:Platform|Portal)(?: (\d[\d.]*))?)?/,
			],
		},
		{ js: "Liferay.ThemeDisplay" },
	],
};
