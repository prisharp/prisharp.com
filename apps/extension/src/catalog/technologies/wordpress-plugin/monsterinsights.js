export default {
	id: "monsterinsights",
	name: "MonsterInsights",
	website: "https://www.monsterinsights.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{
			resource:
				/\/wp-content\/plugins\/google-analytics-(?:for-wordpress|premium)\//,
		},
	],
};
