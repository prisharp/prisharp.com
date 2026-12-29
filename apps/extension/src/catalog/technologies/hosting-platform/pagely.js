export default {
	id: "pagely",
	name: "Pagely",
	website: "https://pagely.com",
	category: "Hosting platform",
	implies: ["wordpress"],
	signals: [{ header: ["server", /^Pagely-ARES\//] }],
};
