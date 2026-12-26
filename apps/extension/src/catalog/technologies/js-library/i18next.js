export default {
	id: "i18next",
	name: "i18next",
	website: "https://www.i18next.com",
	npm: "i18next",
	category: "JS library",
	signals: [
		// the instance, on sites that load it from a script tag
		{ js: "i18next.changeLanguage" },
		// what next-i18next hands a Next.js page
		{ js: "__NEXT_DATA__.props.pageProps._nextI18Next" },
	],
};
