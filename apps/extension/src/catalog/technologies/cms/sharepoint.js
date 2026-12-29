export default {
	id: "sharepoint",
	name: "SharePoint",
	website:
		"https://www.microsoft.com/en-us/microsoft-365/sharepoint/collaboration",
	category: "CMS",
	brand: "microsoft",
	signals: [
		{ header: ["microsoftsharepointteamservices", /^([\d.]+)/] },
		{ header: ["sprequestguid", /./] },
		{ meta: ["generator", /^Microsoft SharePoint$/] },
	],
};
