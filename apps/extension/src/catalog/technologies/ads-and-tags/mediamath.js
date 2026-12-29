export default {
	id: "mediamath",
	name: "MediaMath",
	website: "https://infillion.com/products/dsp/",
	category: "Ads & tags",
	signals: [
		// the event tag an advertiser puts on its site, not its syncs
		{ resource: /\/\/pixel\.mathtag\.com\/event\/js\?/ },
	],
};
