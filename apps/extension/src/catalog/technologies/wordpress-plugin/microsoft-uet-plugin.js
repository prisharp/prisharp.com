export default {
	id: "microsoft-uet-plugin",
	name: "Microsoft Advertising UET plugin",
	website:
		"https://wordpress.org/plugins/microsoft-advertising-universal-event-tracking-uet/",
	category: "WordPress plugin",
	brand: "microsoft",
	icon: "microsoft",
	implies: ["wordpress"],
	signals: [
		{
			resource:
				/\/wp-content\/plugins\/microsoft-advertising-universal-event-tracking-uet\//,
		},
	],
};
