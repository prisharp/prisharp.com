export default {
	id: "easy-digital-downloads",
	name: "Easy Digital Downloads",
	website: "https://easydigitaldownloads.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ meta: ["generator", /^Easy Digital Downloads v([\d.]+)/] },
		{ resource: /\/wp-content\/plugins\/easy-digital-downloads(?:-pro)?\// },
	],
};
