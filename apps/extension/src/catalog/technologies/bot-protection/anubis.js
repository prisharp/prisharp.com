export default {
	id: "anubis",
	name: "Anubis",
	website: "https://anubis.techaro.lol",
	category: "Bot protection",
	signals: [
		{ header: ["x-anubis-status", /^/] },
		{ header: ["x-anubis-action", /^/] },
	],
};
