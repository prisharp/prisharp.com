export default {
	id: "wordpress-com",
	name: "WordPress.com",
	website: "https://wordpress.com",
	category: "Hosting platform",
	brand: "wordpress",
	icon: "wordpress",
	implies: ["wordpress"],
	signals: [
		// x-hacker is not enough: WordPress VIP sends it too
		{ header: ["host-header", /^WordPress\.com$/] },
	],
};
