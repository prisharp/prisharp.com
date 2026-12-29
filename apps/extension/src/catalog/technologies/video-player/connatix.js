export default {
	id: "connatix",
	name: "Connatix",
	website: "https://jwx.com",
	category: "Video player",
	signals: [
		// its player; JW Player loads the ads SDK on the same host
		{ js: "cnxResources" },
		{ resource: /\/\/cds\.connatix\.com\/p\/\d+\/player\./ },
	],
};
