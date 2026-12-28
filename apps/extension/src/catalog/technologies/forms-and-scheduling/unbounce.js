export default {
	id: "unbounce",
	name: "Unbounce",
	website: "https://unbounce.com",
	category: "Forms & scheduling",
	// its popups and sticky bars on a site built with something else: the
	// script on the account's own address, or the bundle that one loads
	signals: [
		{
			resource:
				/\/\/(?:[\da-f]{32}\.js\.ubembed\.com\/|assets\.ubembed\.com\/universalscript\/)/,
		},
	],
};
