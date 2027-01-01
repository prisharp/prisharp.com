export default {
	id: "avo",
	name: "Avo",
	website: "https://www.avo.app",
	category: "Analytics",
	// its Inspector, which checks the events a site sends
	signals: [{ resource: /\/\/(?:api|cdn)\.avo\.app\/inspector\// }],
};
