export default {
	id: "batch",
	name: "Batch",
	website: "https://batch.com",
	category: "Email & push",
	signals: [
		{ resource: /\/\/via\.batch\.com\/v\d+\/bootstrap\.min\.js/ },
		{ js: "batchSDK" },
	],
};
