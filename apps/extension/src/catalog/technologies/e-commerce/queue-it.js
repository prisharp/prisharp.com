export default {
	id: "queue-it",
	name: "Queue-it",
	website: "https://queue-it.com",
	category: "E-commerce",
	signals: [
		{
			resource:
				/\/\/static\.queue-it\.net\/script\/queue(?:client|configloader)\.min\.js/,
		},
		{ header: ["x-queueit-connector", /./] },
	],
};
