export default {
	id: "nitropack",
	name: "NitroPack",
	website: "https://nitropack.io",
	category: "CDN",
	signals: [
		{ resource: /\/wp-content\/plugins\/nitropack\// },
		// its CDN, less the files of other plugins it serves, and what it signs
		// a page with
		{ resource: /\/\/cdn-[a-z0-9]+\.nitrocdn\.com\/(?![^?]*\/plugins\/)/ },
		{ header: ["x-nitro-cache", /^(?:HIT|MISS)/i] },
		{ meta: ["generator", /^NitroPack/] },
	],
};
