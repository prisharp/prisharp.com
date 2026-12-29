export default {
	id: "spectra",
	name: "Spectra",
	website: "https://wpspectra.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// Ultimate Addons for Gutenberg before
		{
			resource:
				/\/wp-content\/plugins\/(?:ultimate-addons-for-gutenberg|spectra-pro|spectra-blocks)\//,
		},
	],
};
