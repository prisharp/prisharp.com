export default {
	id: "litespeed-cache",
	name: "LiteSpeed Cache",
	website:
		"https://www.litespeedtech.com/products/cache-plugins/wordpress-acceleration",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/litespeed-cache\// },
		// the folder it keeps the files it combines in. The LiteSpeed server sends
		// `x-litespeed-cache` without the plugin too.
		{
			resource:
				/\/wp-content\/litespeed\/(?:css|js|ucss|ccss|localres|avatar)\//,
		},
	],
};
