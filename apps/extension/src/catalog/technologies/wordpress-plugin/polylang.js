export default {
	id: "polylang",
	name: "Polylang",
	website: "https://polylang.pro",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/(?:polylang|polylang-pro)\// }],
};
