export default {
	id: "soundmanager2",
	name: "SoundManager 2",
	website: "https://www.schillmania.com/projects/soundmanager2/",
	npm: "soundmanager2",
	category: "JS library",
	signals: [
		// versionNumber reads "V2.97a.20170601"
		{ js: "soundManager.versionNumber", value: /^V([\d.]+)/, version: true },
	],
};
