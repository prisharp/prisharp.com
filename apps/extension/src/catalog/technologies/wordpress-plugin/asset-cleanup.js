export default {
	id: "asset-cleanup",
	name: "Asset CleanUp",
	website: "https://wordpress.org/plugins/wp-asset-clean-up/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/wp-asset-clean-up(?:-pro)?\// },
		// the folder it keeps its files in
		{ resource: /\/wp-content\/cache\/asset-cleanup\/(?![^?]*font-?awesome)/ },
	],
};
