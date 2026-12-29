export default {
	id: "signifyd",
	name: "Signifyd",
	website: "https://www.signifyd.com",
	category: "Bot protection",
	signals: [
		{
			resource:
				/\/\/cdn-scripts\.signifyd\.com\/(?:api|bigcommerce)\/script-tag\.js/,
		},
	],
};
