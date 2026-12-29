export default {
	id: "profile-builder",
	name: "Profile Builder",
	website: "https://www.cozmoslabs.com/wordpress-profile-builder/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/profile-builder\// }],
};
