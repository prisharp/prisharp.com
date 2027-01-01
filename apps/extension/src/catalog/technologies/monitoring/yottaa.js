export default {
	id: "yottaa",
	name: "Yottaa",
	website: "https://www.yottaa.com",
	category: "Monitoring",
	signals: [
		{
			resource:
				/\/\/(?:rapid|qoe)-\d+\.yottaa\.net\/|\/\/rapid-cdn\.yottaa\.com\/rapid\/lib\//,
		},
	],
};
