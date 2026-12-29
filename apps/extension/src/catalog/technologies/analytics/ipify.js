export default {
	id: "ipify",
	name: "ipify",
	website: "https://www.ipify.org",
	category: "Analytics",
	signals: [
		{ resource: /\/\/api(?:64|6)?\.ipify\.org\/?\?(?:[^#]*&)?format=jsonp/ },
	],
};
