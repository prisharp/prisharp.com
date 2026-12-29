export default {
	id: "wp-video-popup",
	name: "WP Video Popup",
	website: "https://wp-video-popup.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/responsive-youtube-vimeo-popup\// },
	],
};
