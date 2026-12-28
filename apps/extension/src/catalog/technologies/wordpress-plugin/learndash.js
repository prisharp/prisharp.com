export default {
	id: "learndash",
	name: "LearnDash",
	website: "https://www.learndash.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/sfwd-lms\// }],
};
