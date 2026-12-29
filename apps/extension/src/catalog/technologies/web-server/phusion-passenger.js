export default {
	id: "phusion-passenger",
	name: "Phusion Passenger",
	website: "https://www.phusionpassenger.com",
	category: "Web server",
	signals: [
		{
			header: [
				"x-powered-by",
				/Phusion Passenger(?:\(R\))?(?: Enterprise)?(?: ([\d.]+))?/,
			],
		},
	],
};
