export default {
	id: "nice-cxone",
	name: "NiCE CXone",
	website: "https://www.nice.com/products/cxone",
	category: "Customer support",
	signals: [
		// its digital channels' loader, and the chat client before them
		{
			resource:
				/\/\/web-modules-de-\w+\.niceincontact\.com\/loader\/\d+\/loader\.js/,
		},
		{
			resource:
				/\/\/home-\w+\.niceincontact\.com\/inContact\/ChatClient\/js\/embed\.min\.js/,
		},
	],
};
