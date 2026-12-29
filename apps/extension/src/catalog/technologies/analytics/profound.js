export default {
	id: "profound",
	name: "Profound",
	website: "https://www.tryprofound.com",
	category: "Analytics",
	// its pixel, for the visits that come from AI answers and ads
	signals: [
		{ resource: /\/\/(?:pixel|events)\.profound\.click\// },
		{ js: "pfq.__core" },
	],
};
