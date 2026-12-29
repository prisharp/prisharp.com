export default {
	id: "threatmetrix",
	name: "ThreatMetrix",
	website: "https://risk.lexisnexis.com/products/threatmetrix",
	category: "Bot protection",
	unless: [{ resource: /\/\/(?:imgs|cdn-scripts)\.signifyd\.com\// }],
	signals: [
		// Signifyd loads its profiling too, for its own checks
		{ resource: /\/\/h\.online-metrix\.net\/fp\/tags\.js/ },
		{ js: "tmx_profiling_started" },
	],
};
