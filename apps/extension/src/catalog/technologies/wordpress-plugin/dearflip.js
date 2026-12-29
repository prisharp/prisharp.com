export default {
	id: "dearflip",
	name: "DearFlip",
	website: "https://dearflip.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// dFlip before
		{ resource: /\/wp-content\/plugins\/(?:dflip|3d-flipbook-dflip-lite)\// },
	],
};
