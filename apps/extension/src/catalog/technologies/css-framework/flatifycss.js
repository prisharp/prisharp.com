export default {
	id: "flatifycss",
	name: "FlatifyCSS",
	website: "https://flatifycss.amimomo.me",
	npm: "flatifycss",
	category: "CSS framework",
	signals: [
		{ resource: /\/flatifycss(?:@(\d[\d.]*))?\/dist\// },
		{ css: /FlatifyCSS version ([\d.]+)/ },
		{ css: /--flatify__[\w-]+:/ },
	],
};
