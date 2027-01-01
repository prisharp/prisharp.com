export default {
	id: "openstreetmap",
	name: "OpenStreetMap",
	website: "https://www.openstreetmap.org",
	category: "Maps",
	// its own map images, drawn by a library such as Leaflet
	signals: [{ resource: /\/\/(?:[abc]\.)?tile\.openstreetmap\.org\/\d+\// }],
};
