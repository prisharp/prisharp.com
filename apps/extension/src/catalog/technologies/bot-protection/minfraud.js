export default {
	id: "minfraud",
	name: "minFraud",
	website: "https://www.maxmind.com/en/solutions/minfraud-services",
	category: "Bot protection",
	icon: "maxmind-geoip",
	// the script that tells one visitor's device from another
	signals: [
		{ resource: /\/\/device\.maxmind\.com\/js\/device/ },
		{ resource: /\/\/[\w-]+\.mmapiws\.com\/ant_squire/ },
	],
};
