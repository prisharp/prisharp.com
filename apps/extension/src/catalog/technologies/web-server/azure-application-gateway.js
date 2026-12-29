export default {
	id: "azure-application-gateway",
	name: "Azure Application Gateway",
	website: "https://azure.microsoft.com/en-us/products/application-gateway",
	category: "Web server",
	brand: "microsoft",
	icon: "azure",
	signals: [{ header: ["server", /^Microsoft-Azure-Application-Gateway\//] }],
};
