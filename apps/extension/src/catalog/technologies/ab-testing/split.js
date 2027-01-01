export default {
	id: "split",
	name: "Split",
	website: "https://www.split.io",
	category: "A/B testing",
	// where its client reads a visitor's flags
	signals: [
		{ resource: /\/\/(?:sdk|auth|streaming|events)\.split\.io\/api\// },
	],
};
