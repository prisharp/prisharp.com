export default {
	id: "coframe",
	name: "Coframe",
	website: "https://www.coframe.com",
	category: "A/B testing",
	signals: [
		{ js: "Coframe.projectId" },
		{ resource: /\/\/ingest\.app\.coframe\.com\// },
		{ resource: /\/\/edge\.cofra\.me\/cf[\w.-]*\.js/ },
	],
};
