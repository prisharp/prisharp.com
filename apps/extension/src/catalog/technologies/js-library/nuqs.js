export default {
	id: "nuqs",
	name: "nuqs",
	website: "https://nuqs.dev",
	npm: "nuqs",
	category: "JS library",
	implies: ["react"],
	// the mark it leaves on the browser's history, to warn when two versions
	// of it are loaded
	signals: [{ js: "history.nuqs.version", version: true }],
};
