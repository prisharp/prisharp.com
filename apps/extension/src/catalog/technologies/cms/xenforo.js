export default {
	id: "xenforo",
	name: "XenForo",
	website: "https://xenforo.com",
	category: "CMS",
	// the id of every page's root element, XenForo in its first version
	signals: [
		{ dom: "html#XF[data-app]", attr: "data-xf" },
		{ dom: "html#XenForo" },
	],
};
