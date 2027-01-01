export default {
	id: "conviva",
	name: "Conviva",
	website: "https://www.conviva.ai",
	category: "Monitoring",
	signals: [
		{ js: "Conviva.Constants.version", version: true },
		{ resource: /\.cws\.conviva\.com\/|\/\/rcg\.conviva\.com\/js\// },
	],
};
