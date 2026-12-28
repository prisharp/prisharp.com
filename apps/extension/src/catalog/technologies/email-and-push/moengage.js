export default {
	id: "moengage",
	name: "MoEngage",
	website: "https://www.moengage.com",
	category: "Email & push",
	signals: [
		{ resource: /\/\/cdn\.moengage\.com\/[\w./-]+\/moe_webSdk/ },
		{ js: "Moengage.getSdkVersion" },
	],
};
