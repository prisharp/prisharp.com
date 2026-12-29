export default {
	id: "happyaddons",
	name: "HappyAddons",
	website: "https://happyaddons.com",
	category: "WordPress plugin",
	implies: ["elementor", "wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/happy-elementor-addons\// }],
};
