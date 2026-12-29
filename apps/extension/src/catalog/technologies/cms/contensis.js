export default {
	id: "contensis",
	name: "Contensis",
	website: "https://www.contensis.com",
	category: "CMS",
	signals: [
		{ meta: ["generator", /^Contensis(?: CMS Version ([\d.]+))?$/] },
		{ header: ["x-contensis-viewer-groups", /^/] },
	],
};
