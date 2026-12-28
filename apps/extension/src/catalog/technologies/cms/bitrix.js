export default {
	id: "bitrix",
	name: "Bitrix",
	website: "https://www.1c-bitrix.ru",
	category: "CMS",
	signals: [
		{ header: ["x-powered-cms", /^Bitrix Site Manager/] },
		{ header: ["p3p", /\/bitrix\/p3p\.xml/] },
		// a site's own cache, and its template's copy of Bitrix's components.
		// The Bitrix24 chat and forms, which any site can load, come from
		// /bitrix/js/ instead
		{ resource: /\/bitrix\/cache\/(?:css|js)\// },
		{
			resource: /\/(?:bitrix|local)\/templates\/[^/?#]+\/components\/bitrix\//,
		},
	],
};
