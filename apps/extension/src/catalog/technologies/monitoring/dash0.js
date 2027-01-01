export default {
	id: "dash0",
	name: "Dash0",
	website: "https://www.dash0.com",
	category: "Monitoring",
	signals: [
		{ resource: /\/\/ingress\.[\w.-]+\.dash0\.com\/v1\// },
		{ resource: /\/@dash0\/sdk-web@(\d+\.\d+\.\d+)\// },
		{ resource: /\/dash0\.iife\.js/ },
	],
};
