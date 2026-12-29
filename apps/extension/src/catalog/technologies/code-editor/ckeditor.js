export default {
	id: "ckeditor",
	name: "CKEditor",
	website: "https://ckeditor.com",
	category: "Code editor",
	signals: [
		{ js: "CKEDITOR.version", version: true },
		{ js: "CKEDITOR_VERSION", version: true },
	],
};
