export default {
	id: "highcharts",
	name: "Highcharts",
	website: "https://www.highcharts.com",
	npm: "highcharts",
	category: "JS library",
	signals: [
		{ js: "Highcharts.version", version: true },
		{ js: "_Highcharts.version", version: true },
		{ js: "Highcharts.seriesTypes" },
	],
};
