export default {
	id: "f5-distributed-cloud",
	name: "F5 Distributed Cloud",
	website: "https://www.f5.com/products/distributed-cloud-services",
	category: "Bot protection",
	signals: [
		// from Volterra, which it was before
		{ header: ["server", /^volt-adc/] },
	],
};
