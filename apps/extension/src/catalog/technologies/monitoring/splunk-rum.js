export default {
	id: "splunk-rum",
	name: "Splunk RUM",
	website: "https://www.splunk.com/en_us/products/real-user-monitoring.html",
	category: "Monitoring",
	icon: "splunk",
	// where its script sends what it measures
	signals: [{ resource: /\/\/rum-ingest\.[\w-]+\.signalfx\.com\/v1\/rum/ }],
};
