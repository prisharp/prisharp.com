export default {
	id: "single-spa",
	name: "single-spa",
	website: "https://single-spa.js.org",
	npm: "single-spa",
	category: "JS library",
	signals: [
		// Set by single-spa itself once the page loads it
		{ js: "singleSpaNavigate" },
	],
};
