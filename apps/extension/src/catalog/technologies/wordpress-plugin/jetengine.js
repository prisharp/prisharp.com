export default {
	id: "jetengine",
	name: "JetEngine",
	website: "https://crocoblock.com/plugins/jetengine/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/jet-engine\// }],
};
