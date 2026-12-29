export default {
	id: "mobon",
	name: "Mobon",
	website: "https://www.mobon.net",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/www\.mediacategory\.com\/script\/common\/media\/\d+/ },
		{
			resource:
				/\/\/(?:img\.mobon\.net|www\.mediacategory\.com)\/js\/common\/HawkEyesMaker\.js/,
		},
		{ js: "Mobon.aDMakerObject" },
	],
};
