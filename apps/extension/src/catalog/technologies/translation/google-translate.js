export default {
	id: "google-translate",
	name: "Google Translate",
	website: "https://translate.google.com",
	category: "Translation",
	brand: "google",
	signals: [
		// GTranslate loads the same script, with a callback of its own
		{
			resource:
				/\/\/translate\.google\.com\/translate_a\/element\.js(?!.*TranslateElementInit2)/,
		},
	],
};
