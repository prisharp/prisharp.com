export default {
	id: "usonar",
	name: "uSonar",
	website: "https://usonar.co.jp",
	category: "Analytics",
	signals: [
		{ resource: /\/\/cdn\.cookie\.sync\.usonar\.jp\/live_acsess\// },
		{ resource: /\/\/apisonar\.go\.usonar\.jp\/liveaccess\/js\// },
		{ resource: /\/\/apis\.usonar\.jp\/alog\/js\d*\/alog\.js/ },
	],
};
