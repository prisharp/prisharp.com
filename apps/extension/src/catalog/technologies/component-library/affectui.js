export default {
	id: "affectui",
	name: "affectUI",
	website: "https://www.affectui.com",
	category: "Component library",
	implies: ["react"],
	// Each component adds a style element of its own, named such as `ui-button`,
	// and draws with colors such as `--aui-ink`. Another kit could name a style
	// element that way too, so it takes the element and the color together.
	signals: [
		{ dom: "style[data-href^='ui-']", weight: 60 },
		{ css: /--aui-ink\b/, weight: 40 },
		{
			script: /--aui-ink\b/,
			label: "its color names in its code",
			weight: 40,
		},
	],
};
