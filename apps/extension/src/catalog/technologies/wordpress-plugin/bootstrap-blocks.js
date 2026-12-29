export default {
	id: "bootstrap-blocks",
	name: "Bootstrap Blocks",
	website: "https://wordpress.org/plugins/wp-bootstrap-blocks/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/wp-bootstrap-blocks\// }],
};
