export default {
	id: "ninetailed",
	name: "Ninetailed",
	website: "https://ninetailed.io",
	category: "A/B testing",
	icon: "contentful",
	// where its client asks which version to show a visitor; Contentful owns it
	signals: [
		{ resource: /\/\/experience\.ninetailed\.co\/v2\/organizations\// },
		{ js: "ninetailed.profile" },
	],
};
