export default {
	id: "menu-icons",
	name: "Menu Icons",
	website: "https://wordpress.org/plugins/menu-icons/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// its own files, not the Font Awesome it ships beside them
		{ resource: /\/wp-content\/plugins\/menu-icons\/(?![^?#]*font-?awesome)/ },
	],
};
