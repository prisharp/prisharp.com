export default {
	id: "curalate",
	name: "Curalate",
	website: "https://www.bazaarvoice.com",
	category: "Reviews",
	signals: [
		// part of Bazaarvoice, and still served from its own address
		{
			resource:
				/\/\/edge\.curalate\.com\/sites\/[\w-]+\/site\/latest\/site\.min\.js/,
		},
	],
};
