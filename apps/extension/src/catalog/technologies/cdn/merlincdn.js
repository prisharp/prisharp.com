export default {
	id: "merlincdn",
	name: "MerlinCDN",
	website: "https://www.erstream.com",
	category: "CDN",
	signals: [
		// mncdn.com is Medianova's network, another company's
		{ header: ["server", /^MerlinCDN$/] },
	],
};
