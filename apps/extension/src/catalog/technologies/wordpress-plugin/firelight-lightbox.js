export default {
	id: "firelight-lightbox",
	name: "Firelight Lightbox",
	website: "https://firelightwp.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// Easy FancyBox before
		{ resource: /\/wp-content\/plugins\/easy-fancybox\// },
	],
};
