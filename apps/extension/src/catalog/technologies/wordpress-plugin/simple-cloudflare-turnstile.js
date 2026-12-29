export default {
	id: "simple-cloudflare-turnstile",
	name: "Simple CAPTCHA with Cloudflare Turnstile",
	website: "https://wordpress.org/plugins/simple-cloudflare-turnstile/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/simple-cloudflare-turnstile\// },
	],
};
