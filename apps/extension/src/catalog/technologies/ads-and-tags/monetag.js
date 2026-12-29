export default {
	id: "monetag",
	name: "Monetag",
	website: "https://monetag.com",
	category: "Ads & tags",
	signals: [
		// its hosts change all the time, the address its tag asks for ads does not
		{ resource: /\/5\/\d+\/\?[^#]*\bjs_build=iclick/ },
	],
};
