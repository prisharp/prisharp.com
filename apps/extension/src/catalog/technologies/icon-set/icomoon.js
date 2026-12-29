export default {
	id: "icomoon",
	name: "IcoMoon",
	website: "https://icomoon.io",
	category: "Icon set",
	signals: [
		// The app names the font it makes "icomoon"
		{ resource: /\/\/cdn\.icomoon\.io\// },
		{ resource: /\/icomoon\.(?:eot|svg|ttf|woff2?)(?:[?#]|$)/i },
	],
};
