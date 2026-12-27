export default {
	id: "siteground-optimizer",
	name: "SiteGround Speed Optimizer",
	website: "https://wordpress.org/plugins/sg-cachepress/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/sg-cachepress\// },
		// the folder it keeps the files it combines in
		{
			resource:
				/\/wp-content\/uploads\/(?:sites\/\d+\/)?siteground-optimizer-assets\//,
		},
	],
};
