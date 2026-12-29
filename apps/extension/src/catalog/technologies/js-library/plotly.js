export default {
	id: "plotly",
	name: "Plotly.js",
	website: "https://plotly.com/javascript/",
	npm: "plotly.js",
	category: "JS library",
	signals: [
		{ js: "Plotly.newPlot" },
		{ js: "Plotly.version", version: true, weight: 50 },
	],
};
