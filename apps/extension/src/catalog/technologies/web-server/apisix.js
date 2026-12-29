export default {
	id: "apisix",
	name: "Apache APISIX",
	website: "https://apisix.apache.org",
	category: "Web server",
	signals: [{ header: ["server", /^APISIX(?:\/([\d.]+))?/] }],
};
