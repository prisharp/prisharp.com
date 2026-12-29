export default {
	id: "iadvize",
	name: "iAdvize",
	website: "https://www.iadvize.com",
	category: "Customer support",
	signals: [
		{ resource: /\/\/[\w-]+\.iadvize\.com\/iadvize\.js/ },
		{ js: "iAdvizeInterface" },
	],
};
