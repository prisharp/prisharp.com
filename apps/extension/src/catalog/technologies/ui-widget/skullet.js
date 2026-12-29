export default {
	id: "skullet",
	name: "Skullet",
	website: "https://skullet.lochie.me",
	npm: "skullet",
	category: "UI widget",
	signals: [
		// the attributes it draws a skeleton with, gone once the content is in
		{ attrPrefix: "skullet-" },
		// the same names in its code and its styles, there all along
		{
			script: /["'`[]skullet-(?:block|ghost|layer|covered)\b/,
			label: "its attribute names in its code",
		},
		{ css: /\[skullet-(?:loading|ghost)\]/ },
	],
};
