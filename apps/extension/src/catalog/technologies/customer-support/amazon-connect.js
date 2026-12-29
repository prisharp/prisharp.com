export default {
	id: "amazon-connect",
	name: "Amazon Connect",
	website: "https://aws.amazon.com/connect/",
	category: "Customer support",
	brand: "amazon",
	icon: "aws",
	signals: [
		// its chat widget, from the account's own address
		{
			resource:
				/\/\/[\w-]+\.my\.connect\.aws\/connectwidget\/static\/amazon-connect-chat-interface-client\.js/,
		},
		{ js: "amazon_connect" },
	],
};
