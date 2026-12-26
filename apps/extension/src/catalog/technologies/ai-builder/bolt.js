export default {
	id: "bolt",
	name: "Bolt",
	website: "https://bolt.new",
	category: "AI builder",
	signals: [
		// what its hosting sends with every page
		{ header: ["x-powered-by", /^Bolt\.new$/i] },
		// the "Made in Bolt" badge, which paid plans can remove
		{ resource: /\/\/bolt\.new\/badge\.js/ },
		// the share image it makes for a site, and the one it falls back to
		{
			meta: [
				"og:image",
				/\/__bolt\/og-image|\/\/bolt\.new\/static\/og_default/,
			],
		},
		{ url: /^https?:\/\/[\w-]+\.bolt\.host\//, label: "A site on bolt.host" },
	],
};
