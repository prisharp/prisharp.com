export default {
	id: "formatjs",
	name: "FormatJS",
	website: "https://formatjs.github.io",
	npm: "react-intl",
	category: "JS library",
	implies: ["react"],
	signals: [
		// where react-intl shares its context between copies of itself, and
		// the switch that turns the sharing off
		{ js: "__REACT_INTL_CONTEXT__" },
		{ js: "__REACT_INTL_BYPASS_GLOBAL_CONTEXT__" },
	],
};
