export default {
	id: "mindbox",
	name: "Mindbox",
	website: "https://mindbox.ru",
	category: "Analytics",
	signals: [
		{ resource: /\/\/[\w-]+(?:\.s)?\.mindbox\.ru\/scripts\/v1\/tracker\.js/ },
		{ resource: /\/\/web-static(?:\.s)?\.mindbox\.ru\/js\/byendpoint\// },
	],
};
