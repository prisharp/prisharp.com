export default {
	id: "tagdiv-composer",
	name: "tagDiv Composer",
	website: "https://tagdiv.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/td-composer\/(?!assets\/fonts\/)/ },
	],
};
