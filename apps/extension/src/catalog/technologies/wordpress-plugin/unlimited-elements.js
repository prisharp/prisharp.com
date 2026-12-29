export default {
	id: "unlimited-elements",
	name: "Unlimited Elements for Elementor",
	website: "https://unlimited-elements.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// its own files, not the Font Awesome it ships beside them,
		// and the folder it writes its widgets' files to
		{
			resource:
				/\/wp-content\/plugins\/(?:unlimited-elements-for-elementor|unlimited-elements-for-elementor-premium)\/(?![^?#]*font-?awesome)/,
		},
		{ resource: /\/uploads\/ac_assets\// },
		{ js: "UERemoteConnection" },
	],
};
