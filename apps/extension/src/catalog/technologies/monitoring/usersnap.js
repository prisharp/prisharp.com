export default {
	id: "usersnap",
	name: "Usersnap",
	website: "https://usersnap.com",
	category: "Monitoring",
	signals: [
		{ resource: /\/\/widget\.usersnap\.com\/(?:global\/)?load\// },
		{ js: "onUsersnapLoad" },
	],
};
