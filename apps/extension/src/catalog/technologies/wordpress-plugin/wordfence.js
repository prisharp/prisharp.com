export default {
	id: "wordfence",
	name: "Wordfence",
	website: "https://www.wordfence.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/wordfence\// },
		{ resource: /[?&]wordfence_(?:lh|logHuman|syncAttackData)=/ },
	],
};
