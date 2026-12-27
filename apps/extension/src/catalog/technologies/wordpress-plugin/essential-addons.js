export default {
	id: "essential-addons",
	name: "Essential Addons for Elementor",
	website: "https://essential-addons.com",
	category: "WordPress plugin",
	implies: ["elementor", "wordpress"],
	signals: [
		{
			resource:
				/\/wp-content\/plugins\/essential-addons-(?:for-elementor-lite|elementor)\//,
		},
		// the folder it writes each page's files to
		{
			resource:
				/\/wp-content\/uploads\/(?:sites\/\d+\/)?essential-addons-elementor\//,
		},
	],
};
