export default {
	id: "zeta-global",
	name: "Zeta Global",
	website: "https://zetaglobal.com",
	category: "Ads & tags",
	signals: [
		// the tag for an advertiser's site, and the pixel named after the site
		{ resource: /\/\/c1\.rfihub\.net\/js\/tc\.min\.js/ },
		{ resource: /\/\/live\.rezync\.com\/sync\?(?:[^#]*&)?k=[\w-]+-pixel/ },
	],
};
