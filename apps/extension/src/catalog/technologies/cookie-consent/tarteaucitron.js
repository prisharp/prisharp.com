export default {
	id: "tarteaucitron",
	name: "tarteaucitron.js",
	website: "https://tarteaucitron.io",
	category: "Cookie consent",
	signals: [
		{ js: "tarteaucitron.version", version: true },
		{ resource: /\/\/cdn(?:tag)?\.tarteaucitron\.io\// },
	],
};
