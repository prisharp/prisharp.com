export default {
	id: "hubbub",
	name: "Hubbub",
	website: "https://morehubbub.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// Social Pug, then Grow, before
		{ resource: /\/wp-content\/plugins\/social-pug\// },
	],
};
