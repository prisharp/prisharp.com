export default {
	id: "google-analytics-for-woocommerce",
	name: "Google Analytics for WooCommerce",
	website: "https://woocommerce.com/products/woocommerce-google-analytics/",
	category: "WordPress plugin",
	implies: ["woocommerce", "wordpress"],
	signals: [
		{
			resource:
				/\/wp-content\/plugins\/woocommerce-google-analytics-integration\//,
		},
	],
};
