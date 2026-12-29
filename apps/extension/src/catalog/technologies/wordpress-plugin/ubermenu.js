export default {
	id: "ubermenu",
	name: "UberMenu",
	website: "https://wpmegamenu.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// its own files, not the Font Awesome it ships beside them
		{ resource: /\/wp-content\/plugins\/ubermenu\/(?![^?#]*font-?awesome)/ },
	],
};
