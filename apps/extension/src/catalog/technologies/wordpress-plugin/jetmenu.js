export default {
	id: "jetmenu",
	name: "JetMenu",
	website: "https://crocoblock.com/plugins/jetmenu/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// its own files, not the Font Awesome it ships beside them
		{ resource: /\/wp-content\/plugins\/jet-menu\/(?![^?#]*font-?awesome)/ },
	],
};
