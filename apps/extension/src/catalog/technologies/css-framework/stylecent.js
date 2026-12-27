export default {
	id: "stylecent",
	name: "Stylecent",
	website: "https://stylecentcss.com",
	npm: "stylecentcss",
	category: "CSS framework",
	signals: [
		{ file: "/stylecent.config.mjs", content: /stylecent/ },
		// Property initials, a colon, value initials: no other framework
		// generates `.d\:f{display:flex}`.
		{
			css: /\.(?:d\\:(?:f|g|b|if|none)\{display|ai\\:c\{align-items|jc\\:(?:sb|c)\{justify-content)/,
		},
		// The base styles of Yumma CSS 3, its earlier name, whose classes such as
		// `.d-f` other sites also write: a silver border on fields with no class.
		{
			css: /textarea:not\(\[class\]\)\s*\{\s*border:\s*1px solid (?:#bfc2c7|rgb\(191,\s*194,\s*199\))/i,
			label: "Yumma CSS 3 base styles",
		},
		{
			classes: [
				"d:f",
				"d:g",
				"d:if",
				"ai:c",
				"jc:sb",
				"jc:c",
				"fd:c",
				"fw:500",
				"fw:600",
				"c:p",
				"w:100%",
				"td:none",
			],
			min: 2,
		},
	],
};
