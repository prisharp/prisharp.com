export default {
	id: "pulsepoint",
	name: "PulsePoint",
	website: "https://www.pulsepoint.com",
	category: "Ads & tags",
	signals: [
		// the page tag a site adds by hand, not its syncs
		{ resource: /\/\/bh\.contextweb\.com\/cp\?p=\d+&(?:token|pageurl)=/ },
	],
};
