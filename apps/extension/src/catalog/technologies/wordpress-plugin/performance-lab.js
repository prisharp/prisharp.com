export default {
	id: "performance-lab",
	name: "Performance Lab",
	website: "https://wordpress.org/plugins/performance-lab/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ meta: ["generator", /^performance-lab ([\d.]+)/] }],
};
