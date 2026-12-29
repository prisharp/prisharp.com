export default {
	id: "powerpack-elementor",
	name: "PowerPack for Elementor",
	website: "https://powerpackelements.com",
	category: "WordPress plugin",
	implies: ["elementor", "wordpress"],
	signals: [
		{
			resource:
				/\/wp-content\/plugins\/(?:powerpack-elements|powerpack-lite-for-elementor)\//,
		},
	],
};
