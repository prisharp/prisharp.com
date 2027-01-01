export default {
	id: "addthis",
	name: "AddThis",
	website: "https://www.addthis.com",
	category: "UI widget",
	ending: {
		label: "Shutting down",
		date: "2023-05-31",
		source:
			"https://community.oracle.com/customerconnect/discussion/673943/oracle-has-made-the-business-decision-to-terminate-all-addthis-services-effective-as-of-may-31-2023",
	},
	// share buttons; Oracle owned it, and its site now leads to Oracle's
	signals: [{ resource: /\/\/s7\.addthis\.com\/js\/\d+\/addthis_widget\.js/ }],
};
