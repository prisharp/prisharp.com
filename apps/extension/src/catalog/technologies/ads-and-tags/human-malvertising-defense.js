export default {
	id: "human-malvertising-defense",
	name: "HUMAN Malvertising Defense",
	website:
		"https://www.humansecurity.com/platform/solutions/malvertising-publishers",
	category: "Ads & tags",
	signals: [
		// the cleanAD script a publisher installs, now part of HUMAN
		{ resource: /\/\/cadmus\d*\.script\.ac\/[\w/]+\.js/ },
	],
};
