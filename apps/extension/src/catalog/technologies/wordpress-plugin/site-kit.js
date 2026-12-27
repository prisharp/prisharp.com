export default {
	id: "site-kit",
	name: "Site Kit by Google",
	website: "https://sitekit.withgoogle.com",
	category: "WordPress plugin",
	brand: "google",
	implies: ["wordpress"],
	signals: [
		{ meta: ["generator", /^Site Kit by Google ([\d.]+)/] },
		{ resource: /\/wp-content\/plugins\/google-site-kit\// },
	],
};
