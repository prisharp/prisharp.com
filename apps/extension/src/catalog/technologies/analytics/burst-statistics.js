export default {
	id: "burst-statistics",
	name: "Burst Statistics",
	website: "https://burst-statistics.com",
	category: "Analytics",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/burst-(?:statistics|pro)\// }],
};
