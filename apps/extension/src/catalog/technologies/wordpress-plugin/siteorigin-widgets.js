export default {
	id: "siteorigin-widgets",
	name: "SiteOrigin Widgets Bundle",
	website: "https://siteorigin.com/widgets-bundle/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// its own files, not the Font Awesome it ships beside them
		{
			resource:
				/\/wp-content\/plugins\/so-widgets-bundle\/(?![^?#]*font-?awesome)/,
		},
	],
};
