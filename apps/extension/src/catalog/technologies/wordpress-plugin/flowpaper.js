export default {
	id: "flowpaper",
	name: "FlowPaper",
	website: "https://flowpaper.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/flowpaper-lite-pdf-flipbook\// },
	],
};
