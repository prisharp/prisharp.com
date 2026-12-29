export default {
	id: "salesforce-chat",
	name: "Salesforce Chat",
	website:
		"https://www.salesforce.com/service/digital-customer-engagement-platform/",
	category: "Customer support",
	brand: "salesforce",
	icon: "salesforce",
	signals: [
		// Enhanced Chat's deployment, then the script the older Chat was installed with
		{
			resource:
				/\/\/[\w.-]+\/(?:[\w-]+\/)?ESW\w+\/assets\/js\/bootstrap\.min\.js/,
		},
		{ js: "embeddedservice_bootstrap" },
		{
			resource:
				/\/\/c\.[\w-]+(?:\.[\w-]+)?\.salesforceliveagent\.com\/content\/g\/(?:js\/[\d.]+\/)?deployment\.js/,
		},
	],
};
