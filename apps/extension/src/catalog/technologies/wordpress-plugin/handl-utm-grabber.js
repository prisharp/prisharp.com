export default {
	id: "handl-utm-grabber",
	name: "HandL UTM Grabber",
	website: "https://utmgrabber.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{
			resource:
				/\/wp-content\/plugins\/(?:handl-utm-grabber|handl-utm-grabber-v3)\//,
		},
	],
};
