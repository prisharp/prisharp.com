export default {
	id: "ibexa",
	name: "Ibexa",
	website: "https://www.ibexa.co",
	category: "CMS",
	signals: [
		// its edition, such as Open Source or Experience, and major version
		{ header: ["x-powered-by", /^Ibexa (?:[A-Za-z]+ )*v(\d+)/] },
	],
};
