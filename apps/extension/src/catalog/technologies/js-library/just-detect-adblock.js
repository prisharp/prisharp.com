export default {
	id: "just-detect-adblock",
	name: "Just Detect Adblock",
	website: "https://github.com/wmcmurray/just-detect-adblock",
	npm: "just-detect-adblock",
	category: "JS library",
	unless: [
		{ js: "blueConicClient" },
		{ resource: /\/plugin\/library\/[0-9a-f]{32}/ },
		{ resource: /\/\/(?:[\w-]+\.)*viously\.com\// },
	],
	signals: [
		// BlueConic's and Viously's scripts carry a copy
		{ js: "justDetectAdblock.detectAnyAdblocker" },
	],
};
