export default {
	id: "ultimate-addons",
	name: "Ultimate Addons for Elementor",
	website: "https://ultimateelementor.com",
	category: "WordPress plugin",
	implies: ["elementor", "wordpress"],
	signals: [
		// its own files, not the library it ships beside them
		{
			resource:
				/\/wp-content\/plugins\/(?:header-footer-elementor|ultimate-elementor)\/(?!assets\/lib\/)/,
		},
	],
};
