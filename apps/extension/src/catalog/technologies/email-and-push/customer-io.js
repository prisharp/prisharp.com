export default {
	id: "customer-io",
	name: "Customer.io",
	website: "https://customer.io",
	category: "Email & push",
	signals: [
		// its first tracker and in-app messages, then its newer data pipelines
		{ resource: /\/\/assets\.customer\.io\/assets\/(?:track|in-app)/ },
		{
			resource:
				/\/\/cdp(?:-eu)?\.customer\.io\/v1\/(?:analytics-js|projects)\//,
		},
	],
};
