export default {
	id: "aegis-rum",
	name: "Tencent Cloud RUM",
	website: "https://cloud.tencent.com/product/rum",
	category: "Monitoring",
	signals: [
		{ js: "Aegis.installedPlugins" },
		{ resource: /\/\/(?:tam\.)?cdn-go\.cn\/aegis(?:-sdk)?\// },
	],
};
