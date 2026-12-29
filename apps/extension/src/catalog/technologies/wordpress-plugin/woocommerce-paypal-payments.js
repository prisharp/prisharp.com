export default {
	id: "woocommerce-paypal-payments",
	name: "WooCommerce PayPal Payments",
	website: "https://woocommerce.com/products/woocommerce-paypal-payments/",
	category: "WordPress plugin",
	brand: "paypal",
	implies: ["woocommerce", "wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/woocommerce-paypal-payments\// },
	],
};
