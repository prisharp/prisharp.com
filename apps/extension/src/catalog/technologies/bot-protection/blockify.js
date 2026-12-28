export default {
	id: "blockify",
	name: "Blockify",
	website: "https://blockifyapp.com",
	category: "Bot protection",
	// blocks countries, addresses and bots on a store: the script tag it adds,
	// and the hosts it reads a visitor from
	signals: [
		{ dom: "#blockifyScriptTag" },
		{
			resource:
				/\/\/media\.synctrack\.io\/megamind-fraud\/blockify|\/\/(?:fraud|fingerprint)\.blockifyapp\.com\//,
		},
	],
};
