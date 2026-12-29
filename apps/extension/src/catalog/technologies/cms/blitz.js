export default {
	id: "blitz",
	name: "Blitz",
	website: "https://putyourlightson.com/plugins/blitz",
	category: "CMS",
	implies: ["craft-cms"],
	signals: [
		// It adds its name after Craft's: "Craft CMS,Blitz"
		{ header: ["x-powered-by", /(?:^|[\s,])Blitz(?:$|,)/] },
	],
};
