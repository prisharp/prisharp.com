export default {
	id: "translatepress",
	name: "TranslatePress",
	website: "https://translatepress.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{
			resource:
				/\/wp-content\/plugins\/translatepress-(?:multilingual|developer|business|personal)\//,
		},
	],
};
