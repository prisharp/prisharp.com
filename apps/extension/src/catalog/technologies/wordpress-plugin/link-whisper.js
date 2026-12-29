export default {
	id: "link-whisper",
	name: "Link Whisper",
	website: "https://linkwhisper.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{
			resource:
				/\/wp-content\/plugins\/(?:link-whisper|link-whisper-premium)\//,
		},
	],
};
