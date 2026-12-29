export default {
	id: "formstack",
	name: "Formstack",
	website: "https://www.formstack.com",
	category: "Forms & scheduling",
	signals: [
		// an embedded form, and the script that counts its views
		{ resource: /\/\/www\.formstack\.com\/js\/fsa\.js/ },
		{ resource: /\/\/[\w-]+\.formstack\.com\/forms\/js\.php\// },
	],
};
