export default {
	id: "azion",
	name: "Azion",
	website: "https://www.azion.com",
	category: "CDN",
	signals: [
		{ header: ["x-azion-request-id", /./] },
		{ header: ["x-azion-edge-location", /./] },
	],
};
