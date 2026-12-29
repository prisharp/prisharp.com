export default {
	id: "simple-lightbox",
	name: "Simple Lightbox",
	website: "https://wordpress.org/plugins/simple-lightbox/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/simple-lightbox\// }],
};
