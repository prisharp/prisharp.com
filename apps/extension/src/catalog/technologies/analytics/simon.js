export default {
	id: "simon",
	name: "Simon AI",
	website: "https://www.simon.ai",
	category: "Analytics",
	signals: [
		{ js: "SimonData", value: /^sd$/ },
		{ resource: /\/\/static\.simonsignal\.com\// },
	],
};
