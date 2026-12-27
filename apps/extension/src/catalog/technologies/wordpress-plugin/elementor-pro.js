export default {
	id: "elementor-pro",
	name: "Elementor Pro",
	website: "https://elementor.com/pro/",
	category: "WordPress plugin",
	icon: "elementor",
	implies: ["elementor", "wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/elementor-pro\// },
		{ js: "elementorProFrontend" },
	],
};
