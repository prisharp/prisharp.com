export default {
	id: "alibaba-cloud-oss",
	name: "Alibaba Cloud OSS",
	website: "https://www.alibabacloud.com/product/object-storage-service",
	category: "Hosting platform",
	signals: [{ header: ["x-oss-request-id", /./] }],
};
