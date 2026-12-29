export default {
	id: "nette",
	name: "Nette",
	website: "https://nette.org",
	category: "Server framework",
	implies: ["php"],
	signals: [
		// Set by nette-forms, the script of Nette's forms
		{ js: "Nette.validateControl" },
	],
};
