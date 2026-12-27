export default {
	id: "post-views-counter",
	name: "Post Views Counter",
	website: "https://postviewscounter.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/post-views-counter(?:-pro)?\// },
	],
};
