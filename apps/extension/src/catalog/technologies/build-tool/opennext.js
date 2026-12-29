export default {
	id: "opennext",
	name: "OpenNext",
	website: "https://opennext.js.org",
	category: "Build tool",
	implies: ["nextjs"],
	signals: [{ header: ["x-opennext", /./] }],
};
