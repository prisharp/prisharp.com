export default {
	id: "aws-waf",
	name: "AWS WAF",
	website: "https://aws.amazon.com/waf/",
	category: "Bot protection",
	brand: "amazon",
	icon: "aws",
	signals: [
		{
			resource:
				/\/\/[\w.-]+\.awswaf\.com\/(?:\w+\/)+(?:challenge(?:\.compact)?|jsapi|captcha)\.js/,
		},
		{ header: ["x-amzn-waf-action", /./] },
	],
};
