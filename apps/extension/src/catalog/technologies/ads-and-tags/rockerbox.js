export default {
	id: "rockerbox",
	name: "Rockerbox",
	website: "https://www.rockerbox.com",
	category: "Ads & tags",
	signals: [
		// its tag, often served from the site's own subdomain
		{
			resource:
				/\/\/getrockerbox\.com\/(?:assets\/wxyz\.js|customdomain\/|jpuid\?jsonp=RB\.)/,
		},
		{ resource: /\/assets\/wxyz\.rb\.js/ },
	],
};
