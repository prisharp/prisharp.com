export default {
	id: "cyberpanel",
	name: "CyberPanel",
	website: "https://cyberpanel.net",
	category: "Hosting platform",
	signals: [{ header: ["x-powered-by", /^CyberPanel(?:-OLS)?\/([\d.]+)/] }],
};
