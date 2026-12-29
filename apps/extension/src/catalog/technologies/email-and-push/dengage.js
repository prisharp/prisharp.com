export default {
	id: "dengage",
	name: "D·engage",
	website: "https://dengage.com",
	category: "Email & push",
	signals: [
		{
			resource:
				/\/\/pcdn\.dengage\.com\/p\/push\/\d+\/[\w-]+\/dengage_sdk(?:_loader)?\.js/,
		},
	],
};
