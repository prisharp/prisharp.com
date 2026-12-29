export default {
	id: "safe-report-comments",
	name: "Safe Report Comments",
	website: "https://wordpress.org/plugins/safe-report-comments/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/safe-report-comments\// }],
};
