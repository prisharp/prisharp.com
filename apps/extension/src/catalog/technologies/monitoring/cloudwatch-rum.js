export default {
	id: "cloudwatch-rum",
	name: "Amazon CloudWatch RUM",
	website: "https://aws.amazon.com/cloudwatch/",
	category: "Monitoring",
	brand: "amazon",
	signals: [
		{ js: "AwsRumClient" },
		{ resource: /\/\/client\.rum\.[\w-]+\.amazonaws\.com\// },
	],
};
