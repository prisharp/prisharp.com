export default {
	id: "webmarkupmin",
	name: "WebMarkupMin",
	website: "https://github.com/Taritsyn/WebMarkupMin",
	category: "Server framework",
	implies: ["aspnet"],
	signals: [{ header: ["x-html-minification-powered-by", /^WebMarkupMin/] }],
};
