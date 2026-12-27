export default {
	id: "the-events-calendar",
	name: "The Events Calendar",
	website: "https://theeventscalendar.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// its own files, not the library it ships beside them
		{
			resource:
				/\/wp-content\/plugins\/(?:the-events-calendar|events-calendar-pro)\/(?!common\/vendor\/)/,
		},
		{ header: ["x-tec-api-version", /^v\d/] },
	],
};
