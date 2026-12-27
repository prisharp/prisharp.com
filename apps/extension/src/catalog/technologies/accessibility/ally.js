export default {
	id: "ally",
	name: "Ally",
	website: "https://elementor.com/products/ally-web-accessibility/",
	category: "Accessibility",
	implies: ["wordpress"],
	signals: [
		// its folder keeps the name it had, Pojo Accessibility
		{ resource: /\/wp-content\/plugins\/pojo-accessibility\// },
	],
};
