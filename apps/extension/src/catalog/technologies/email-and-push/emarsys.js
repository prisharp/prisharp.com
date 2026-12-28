export default {
	id: "emarsys",
	name: "Emarsys",
	website: "https://emarsys.com",
	category: "Email & push",
	signals: [
		// its tracker, once Scarab Research's, and its web push
		{ resource: /\/\/(?:cdn|static)\.scarabresearch\.com\/(?:js|wpjs)\// },
		{ resource: /\/\/assets\.emarsys\.net\/web-emarsys-sdk\// },
		// the same tracker from a site's own host
		{ js: "Scarab.setMerchantId" },
	],
};
