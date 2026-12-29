export default {
	id: "adobe-dynamic-media",
	name: "Adobe Dynamic Media",
	website:
		"https://experienceleague.adobe.com/en/docs/dynamic-media-classic/using/home",
	category: "CDN",
	brand: "adobe",
	signals: [
		// It was Scene7, and still serves from that host
		{ resource: /\.scene7\.com\/(?:is\/(?:image|content)|s7viewers|s7sdk)\// },
	],
};
