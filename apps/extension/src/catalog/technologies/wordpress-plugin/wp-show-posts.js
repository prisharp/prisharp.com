export default {
	id: "wp-show-posts",
	name: "WP Show Posts",
	website: "https://wpshowposts.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/wp-show-posts(?:-pro)?\// }],
};
