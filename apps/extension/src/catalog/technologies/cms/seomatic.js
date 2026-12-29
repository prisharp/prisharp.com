export default {
	id: "seomatic",
	name: "SEOmatic",
	website: "https://nystudio107.com/plugins/seomatic",
	category: "CMS",
	implies: ["craft-cms"],
	signals: [{ meta: ["generator", /^SEOmatic$/] }],
};
