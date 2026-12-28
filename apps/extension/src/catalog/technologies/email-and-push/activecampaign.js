export default {
	id: "activecampaign",
	name: "ActiveCampaign",
	website: "https://www.activecampaign.com",
	category: "Email & push",
	signals: [
		// its site tracking, a form it hosts, and its own WordPress plugin
		{
			resource:
				/\/\/(?:diffuser-cdn\.app-us1\.com\/diffuser\/|prism\.app-us1\.com\/?\?)/,
		},
		{ resource: /\/\/[\w-]+\.activehosted\.com\/f\/embed\.php/ },
		{ resource: /\/plugins\/activecampaign-subscription-forms\// },
	],
};
