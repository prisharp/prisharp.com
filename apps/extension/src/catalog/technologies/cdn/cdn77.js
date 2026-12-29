export default {
	id: "cdn77",
	name: "CDN77",
	website: "https://www.cdn77.com",
	category: "CDN",
	signals: [
		// /publisher/ is an ad script other companies load from their own zone
		{ resource: /\/\/\d+\.rsc\.cdn77\.org\/(?!publisher\/|_app\/)/ },
	],
};
