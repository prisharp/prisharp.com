export default {
	id: "royal-addons",
	name: "Royal Addons for Elementor",
	website: "https://royal-elementor-addons.com",
	category: "WordPress plugin",
	implies: ["elementor", "wordpress"],
	signals: [
		// its own files, not the library it ships beside them
		{
			resource:
				/\/wp-content\/plugins\/(?:royal-elementor-addons|wpr-addons-pro)\/(?!assets\/(?:css|js)\/lib\/lightgallery\/)/,
		},
	],
};
