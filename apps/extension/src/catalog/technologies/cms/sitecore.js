export default {
	id: "sitecore",
	name: "Sitecore",
	website: "https://www.sitecore.com",
	category: "CMS",
	signals: [
		// its media library, and the one its headless sites read
		{ resource: /^https?:\/\/[^?#]*\/-\/(?:jss)?media\//i },
		{ resource: /\/\/edge\.sitecorecloud\.io\/[^/?#]+\/media\// },
		{ resource: /\/sitecore\/api\/layout\// },
		// the layout a headless page made with Next.js is drawn from
		{ js: "__NEXT_DATA__.props.pageProps.layoutData.sitecore" },
	],
};
