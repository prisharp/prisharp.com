export default {
	id: "geetest",
	name: "GeeTest",
	website: "https://www.geetest.com",
	category: "Bot protection",
	signals: [
		{ resource: /\/\/static\.geetest\.com\/static\/(?:tools\/gt|js\/)/ },
		{ js: "initGeetest" },
	],
};
