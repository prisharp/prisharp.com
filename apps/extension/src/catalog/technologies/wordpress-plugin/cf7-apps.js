export default {
	id: "cf7-apps",
	name: "CF7 Apps",
	website: "https://cf7apps.com",
	category: "WordPress plugin",
	implies: ["contact-form-7", "wordpress"],
	signals: [
		// Honeypot for Contact Form 7 before
		{ resource: /\/wp-content\/plugins\/contact-form-7-honeypot\// },
	],
};
