export default {
	id: "kadence-blocks",
	name: "Kadence Blocks",
	website: "https://www.kadencewp.com/kadence-blocks/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/kadence-blocks(?:-pro)?\// }],
};
