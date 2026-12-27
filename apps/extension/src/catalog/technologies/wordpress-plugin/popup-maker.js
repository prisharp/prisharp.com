export default {
	id: "popup-maker",
	name: "Popup Maker",
	website: "https://wppopupmaker.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/popup-maker(?:-pro)?\// },
		// the folder it writes its styles and scripts to
		{ resource: /\/wp-content\/uploads\/(?:sites\/\d+\/)?pum\/pum-site-/ },
	],
};
