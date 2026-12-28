export default {
	id: "whatmore",
	name: "Whatmore",
	website: "https://www.whatmore.ai",
	category: "E-commerce",
	// shoppable videos, from the events its Shopify app sends
	signals: [
		{ resource: /\/\/(?:data|consumer)\.whatmore\.ai\// },
		{ js: "whatmorePdpCarouselEvents" },
	],
};
