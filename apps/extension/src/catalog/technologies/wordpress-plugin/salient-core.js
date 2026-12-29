export default {
	id: "salient-core",
	name: "Salient Core",
	website: "https://themenectar.com/salient/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// the plugin the Salient theme installs
		{ resource: /\/wp-content\/plugins\/salient-core\// },
	],
};
