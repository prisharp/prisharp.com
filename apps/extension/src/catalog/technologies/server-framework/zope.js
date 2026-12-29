export default {
	id: "zope",
	name: "Zope",
	website: "https://zope.dev",
	category: "Server framework",
	signals: [
		{ header: ["server", /^Zope\/\(([\d.]+)/] },
		{ header: ["x-powered-by", /^Zope \(www\.zope\.(?:dev|org)\)/] },
	],
};
