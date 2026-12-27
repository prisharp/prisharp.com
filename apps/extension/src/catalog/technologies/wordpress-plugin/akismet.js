export default {
	id: "akismet",
	name: "Akismet",
	website: "https://akismet.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/akismet\// }],
};
