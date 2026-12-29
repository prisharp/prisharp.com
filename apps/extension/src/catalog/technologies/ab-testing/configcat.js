export default {
	id: "configcat",
	name: "ConfigCat",
	website: "https://configcat.com",
	category: "A/B testing",
	signals: [{ js: "configCatClient.getValueAsync" }],
};
