export default {
	id: "yumma-css",
	name: "Yumma CSS",
	icon: "stylecent",
	website: "https://www.npmjs.com/package/yummacss",
	npm: "yummacss",
	category: "CSS framework",
	signals: [
		// Version 3 and its syntax, `.d-f`. From version 4 it writes Stylecent's
		// classes, `.d\:f`, and shows as Stylecent, the name it goes by now.
		// It takes both. Other sites write classes such as `.d-f` of their own,
		// and version 4.0 has the same base styles: a silver border on fields with
		// no class.
		{
			css: /textarea:not\(\[class\]\)\s*\{\s*border:\s*1px solid (?:#bfc2c7|rgb\(191,\s*194,\s*199\))/i,
			label: "Yumma CSS 3 base styles",
			weight: 50,
			version: "3",
		},
		{
			css: /\.(?:d-(?:f|g|b|if)\s*\{\s*display|ai-c\s*\{\s*align-items|fd-c\s*\{\s*flex-direction|jc-(?:sb|c)\s*\{\s*justify-content)/,
			weight: 50,
		},
	],
};
