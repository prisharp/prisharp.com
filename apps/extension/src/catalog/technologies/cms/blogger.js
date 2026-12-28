export default {
	id: "blogger",
	name: "Blogger",
	website: "https://www.blogger.com",
	category: "CMS",
	brand: "google",
	signals: [
		{ meta: ["generator", /^blogger$/i] },
		// the styles and scripts of a blog's own widgets. Images from Blogger's
		// store, which any site can show, come from other hosts
		{ resource: /\/\/www\.blogger\.com\/static\/v1\/widgets\// },
		// the namespace its templates are written in
		{ dom: "html[xmlns\\:expr$='://www.google.com/2005/gml/expr']" },
	],
};
