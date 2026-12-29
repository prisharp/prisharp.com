export default {
	id: "pdfjs",
	name: "PDF.js",
	website: "https://mozilla.github.io/pdf.js/",
	npm: "pdfjs-dist",
	category: "JS library",
	signals: [
		{ js: "pdfjsLib.GlobalWorkerOptions" },
		{ js: "pdfjsLib.version", version: true, weight: 50 },
	],
};
