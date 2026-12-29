export default {
	id: "iframemanager",
	name: "iframemanager",
	website: "https://github.com/orestbida/iframemanager",
	category: "Cookie consent",
	signals: [
		// not the copy CookieChimp loads
		{
			resource:
				/^(?!https?:\/\/cdn\.cookiechimp\.com\/).*\/iframemanager(?:\.min|-[\da-f]{16,})?\.js/,
		},
	],
};
