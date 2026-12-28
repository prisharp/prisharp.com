export default {
	id: "albacross",
	name: "Albacross",
	website: "https://albacross.com",
	category: "Analytics",
	signals: [
		{ resource: /\/\/serve\.albacross\.com\/track\.js/ },
		// the account it reports to
		{ js: "_nQc", value: /^\d{8}$/ },
	],
};
