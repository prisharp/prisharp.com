export default {
	id: "salesforce-marketing-cloud",
	name: "Salesforce Marketing Cloud",
	website: "https://www.salesforce.com/marketing/",
	category: "Analytics",
	brand: "salesforce",
	icon: "salesforce",
	signals: [
		// its collect script, at a host named for the account, and what the script
		// adds to the queue a site sets before it loads
		{ resource: /\/\/\d+\.collect\.igodigital\.com\/collect\.js/ },
		{ js: "_etmc.setOrgId" },
	],
};
