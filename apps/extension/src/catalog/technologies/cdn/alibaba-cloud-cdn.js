export default {
	id: "alibaba-cloud-cdn",
	name: "Alibaba Cloud CDN",
	website: "https://www.alibabacloud.com/product/content-delivery-network",
	category: "CDN",
	signals: [{ header: ["ali-swift-global-savetime", /^\d+$/] }],
};
