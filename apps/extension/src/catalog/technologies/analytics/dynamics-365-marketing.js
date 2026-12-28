export default {
	id: "dynamics-365-marketing",
	name: "Dynamics 365 Marketing",
	website:
		"https://www.microsoft.com/en-us/dynamics-365/products/customer-insights",
	category: "Analytics",
	brand: "microsoft",
	icon: "microsoft",
	signals: [
		// its visit tracker and the loader of its forms
		{
			resource:
				/\/\/mktdplp102cdn\.azureedge\.net\/public\/[\w./-]+\/js\/(?:ws-tracking|form-loader)\.js/,
		},
		{ dom: ".d365-mkt-config" },
	],
};
