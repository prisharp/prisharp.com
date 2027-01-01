export default {
	id: "indigitall",
	name: "indigitall",
	website: "https://indigitall.com",
	category: "Email & push",
	signals: [
		{ js: "indigitall.deviceGet" },
		{ resource: /\/\/(?:[\w-]+\.)?device-api\.indigitall\.com\// },
	],
};
