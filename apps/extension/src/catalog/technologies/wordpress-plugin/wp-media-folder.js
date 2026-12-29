export default {
	id: "wp-media-folder",
	name: "WP Media Folder",
	website: "https://www.joomunited.com/wordpress-products/wp-media-folder",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/wp-media-folder\// }],
};
