export default {
	id: "alibaba-cloud-captcha",
	name: "Alibaba Cloud CAPTCHA",
	website: "https://www.alibabacloud.com/en/product/captcha",
	category: "Bot protection",
	signals: [
		{ resource: /\/\/o\.alicdn\.com\/captcha-frontend\// },
		{ resource: /\/\/cf\.aliyun\.com\/nocaptcha\/initialize\.jsonp/ },
	],
};
