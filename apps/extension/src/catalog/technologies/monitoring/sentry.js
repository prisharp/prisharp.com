export default {
	id: "sentry",
	name: "Sentry",
	website: "https://sentry.io",
	category: "Monitoring",
	signals: [
		{ js: "__SENTRY__" },
		{ resource: /browser\.sentry-cdn\.com|\.ingest\.(?:\w+\.)?sentry\.io/ },
		// what its build plugins and SDK leave on the page
		{ js: "_sentryDebugIds" },
		{ js: "SENTRY_RELEASE.id" },
		{ js: "_sentryModuleMetadata" },
		// its Loader Script, and Raven, its older SDK
		{ resource: /\/\/js\.sentry-cdn\.com\/\w+\.min\.js/ },
		{ js: "Raven.config" },
	],
	// Services many sites load, such as a video player or a chat, carry their own
	// copy of Sentry and leave its globals on the page. When every file that has
	// it comes from one of these, the site itself doesn't use it. Each was found
	// serving it on the saved sites; the last is the file Wistia's player asks for.
	unless: [
		{
			script:
				/__SENTRY__|sentry\.javascript\.|\/\/[0-9a-f]{16,}(?::[0-9a-f]+)?@[\w.-]+\/(?:[\w-]+\/)?\d+|Raven\.config|SENTRY_RELEASE|_sentryDebugIds|_sentryModuleMetadata/,
			only: /^https?:\/\/(?:[\w-]+\.)*(?:360yield\.com|abmatic\.ai|affirm\.com|brambles\.ai|chargebee\.com|chilipiper\.com|connect-js\.stripe\.com|cpcdp\.com|emrld\.ltd|emrldtp\.com|fundraiseup\.com|fwcdn3\.com|getbento\.com|getbreakout\.ai|getwarmly\.com|hcaptcha\.com|helpfeel\.com|hotjar\.com|idcommerce\.com\.br|intelligems\.io|intelligent-assistant\.io|intercomcdn\.com|invocacdn\.com|iteratehq\.com|jotform\.com|js\.stripe\.com|kapa\.ai|kindlycdn\.com|klarna\.com|klaviyo\.com|m10s\.io|mindbox\.ru|neverbounce\.com|optibase\.io|parastorage\.com|postscript\.io|powerrobotflower\.com|propfuel\.com|quiq-cdn\.com|rambler\.ru|rechargecdn\.com|sae-conversational\.com|spara\.co|sprig\.com|squarespace\.com|starsbuildingweb\.com|stylux\.io|sumome\.com|tidio\.co|tolstoycomments\.com|tpwgt\.com|useinsider\.com|userleap\.com|vimeocdn\.com|viqeo\.tv|walls\.io|wistia\.com|wistia\.net|zdassets\.com)\/|^https:\/\/browser\.sentry-cdn\.com\/9\.6\.1\/bundle\.min\.js/,
		},
	],
};
