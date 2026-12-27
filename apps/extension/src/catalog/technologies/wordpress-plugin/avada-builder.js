export default {
	id: "avada-builder",
	name: "Avada Builder",
	website: "https://avada.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/fusion-builder\// }],
};
