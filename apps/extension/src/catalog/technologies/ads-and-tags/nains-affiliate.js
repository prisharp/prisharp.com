export default {
	id: "nains-affiliate",
	name: "NAINS AFFILIATE",
	website: "https://www.valuecommerce.ne.jp",
	category: "Ads & tags",
	signals: [
		// the affiliate tags of ValueCommerce, its earlier name
		{ resource: /\/\/trj\.valuecommerce\.com\/vclp\.js/ },
		{ resource: /\/\/aml\.valuecommerce\.com\/vcdal\.js/ },
	],
};
