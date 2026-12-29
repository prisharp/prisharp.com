export default {
	id: "woocommerce-subscriptions",
	name: "WooCommerce Subscriptions",
	website: "https://woocommerce.com/products/woocommerce-subscriptions/",
	category: "WordPress plugin",
	implies: ["woocommerce", "wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/woocommerce-subscriptions\// }],
};
