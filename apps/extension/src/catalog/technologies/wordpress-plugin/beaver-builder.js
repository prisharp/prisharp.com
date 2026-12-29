export default {
	id: "beaver-builder",
	name: "Beaver Builder",
	website: "https://www.wpbeaverbuilder.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// its own files, not the Font Awesome it ships beside them
		{
			resource:
				/\/wp-content\/plugins\/(?:bb-plugin|beaver-builder-lite-version)\/(?![^?#]*font-?awesome)/,
		},
		{ js: "FLBuilderLayoutConfig" },
	],
};
