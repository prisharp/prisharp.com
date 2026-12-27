export default {
	id: "cleantalk",
	name: "CleanTalk",
	website: "https://cleantalk.org",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ resource: /\/wp-content\/plugins\/cleantalk-spam-protect\// },
		{ resource: /\/\/(?:fd|moderate)\.cleantalk\.org\// },
	],
};
