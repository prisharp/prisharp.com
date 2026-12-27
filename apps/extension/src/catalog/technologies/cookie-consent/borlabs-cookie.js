export default {
	id: "borlabs-cookie",
	name: "Borlabs Cookie",
	website: "https://borlabs.io/borlabs-cookie/",
	category: "Cookie consent",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/borlabs-cookie\// }],
};
