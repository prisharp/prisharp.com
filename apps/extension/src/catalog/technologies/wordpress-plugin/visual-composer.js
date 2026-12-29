export default {
	id: "visual-composer",
	name: "Visual Composer Website Builder",
	website: "https://visualcomposer.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// WPBakery once named itself Visual Composer too, without "Website Builder"
		{ meta: ["generator", /^Powered by Visual Composer Website Builder/] },
		{ resource: /\/wp-content\/plugins\/visualcomposer\// },
	],
};
