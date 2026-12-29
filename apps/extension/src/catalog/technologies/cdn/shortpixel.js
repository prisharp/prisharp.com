export default {
	id: "shortpixel",
	name: "ShortPixel",
	website: "https://shortpixel.com",
	category: "CDN",
	signals: [
		{ resource: /\/\/cdn\.shortpixel\.ai\/(?!\S*\/asset-cleanup\/)/ },
		{ resource: /\/wp-content\/plugins\/shortpixel-adaptive-images\// },
	],
};
