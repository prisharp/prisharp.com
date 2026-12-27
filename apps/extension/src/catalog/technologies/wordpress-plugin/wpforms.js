export default {
	id: "wpforms",
	name: "WPForms",
	website: "https://wpforms.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/wpforms(?:-lite)?\// },
		{ dom: "form.wpforms-form" },
	],
};
