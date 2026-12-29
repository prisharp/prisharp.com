export default {
	id: "rate-my-post",
	name: "Rate My Post",
	website: "https://feedbackwp.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/rate-my-post\// }],
};
