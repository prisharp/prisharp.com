export default {
	id: "stop-user-enumeration",
	name: "Stop User Enumeration",
	website: "https://fullworksplugins.com/products/stop-user-enumeration/",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/stop-user-enumeration\// }],
};
