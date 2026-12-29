export default {
	id: "oracle-fusion-middleware",
	name: "Oracle Fusion Middleware",
	website: "https://www.oracle.com/middleware/",
	category: "Web server",
	signals: [
		// The id its Dynamic Monitoring Service gives each request
		{ header: ["x-oracle-dms-ecid", /./] },
	],
};
