export default {
	id: "inkeep",
	name: "Inkeep",
	website: "https://inkeep.com",
	category: "Customer support",
	signals: [
		{ resource: /\/@inkeep\/(?:cxkit|widget|uikit)[\w-]*@?[\w.-]*\// },
		{ dom: "inkeep-portal, [id^='inkeep-widget'], [id^='inkeep-shadow']" },
		{ js: "Inkeep.ChatButton" },
	],
};
