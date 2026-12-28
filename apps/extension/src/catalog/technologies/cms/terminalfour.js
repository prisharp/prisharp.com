export default {
	id: "terminalfour",
	name: "Terminalfour",
	website: "https://www.terminalfour.com",
	category: "CMS",
	signals: [
		{ meta: ["generator", /^Terminalfour/i] },
		// the host that resizes and serves a site's images
		{ resource: /\/\/pxl\d*-[\w-]+\.terminalfour\.net\// },
	],
};
