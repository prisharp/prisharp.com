export default {
	id: "totalsurvey",
	name: "TotalSurvey",
	website: "https://totalsuite.net/product/totalsurvey/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/(?:totalsurvey|total-survey-pro)\// },
	],
};
