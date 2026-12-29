export default {
	id: "astra-pro",
	name: "Astra Pro",
	website: "https://wpastra.com/pro/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/astra-addon\// }],
};
