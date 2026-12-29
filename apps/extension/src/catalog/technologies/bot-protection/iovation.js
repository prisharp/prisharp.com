export default {
	id: "iovation",
	name: "TruValidate",
	website:
		"https://www.transunion.com/solution/truvalidate/digital-insights/device-risk",
	category: "Bot protection",
	signals: [
		// iovation before TransUnion renamed it
		{ resource: /\/\/mpsnare\.iesnare\.com\/(?:snare|general5\/wdp)\.js/ },
	],
};
