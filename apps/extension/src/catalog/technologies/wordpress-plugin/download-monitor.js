export default {
	id: "download-monitor",
	name: "Download Monitor",
	website: "https://www.download-monitor.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/download-monitor\// }],
};
