export default {
	id: "search-and-filter",
	name: "Search & Filter",
	website: "https://searchandfilter.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/search-filter(?:-pro)?\// }],
};
