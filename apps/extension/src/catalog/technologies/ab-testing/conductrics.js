export default {
	id: "conductrics",
	name: "Conductrics",
	website: "https://www.conductrics.com",
	category: "A/B testing",
	signals: [
		{
			resource:
				/\/\/[\w-]+\.cdn-v\d+\.conductrics\.com\/[\w/-]+\/agent-api\/js\//,
		},
	],
};
