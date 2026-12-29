export default {
	id: "izooto",
	name: "iZooto",
	website: "https://izooto.com",
	category: "Email & push",
	signals: [
		{ resource: /\/\/cdn\.izooto\.com\/scripts\/(?:\w{40}|sdk\/\w+)\.js/ },
	],
};
