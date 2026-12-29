export default {
	id: "module-federation",
	name: "Module Federation",
	website: "https://module-federation.io",
	npm: "@module-federation/enhanced",
	category: "Build tool",
	unless: [{ resource: /\/\/cdn\.prod\.website-files\.com\/[\w-]+\/js\// }],
	signals: [
		// Webflow's own script carries it on every site it builds
		{ js: "__FEDERATION__.__INSTANCES__" },
	],
};
