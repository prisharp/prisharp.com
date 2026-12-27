export default {
	id: "appwrite",
	name: "Appwrite",
	website: "https://appwrite.io",
	npm: "appwrite",
	category: "Backend",
	signals: [
		// The header its web SDK sends with every request, also to a server of the
		// site's own. The word alone is in lists of domain endings, for its hosting.
		{
			script: /["'`]X-Appwrite-Project["'`]/i,
			label: "Appwrite's SDK in its code",
		},
		{
			script:
				/setEndpoint\(\s*["'`]https:\/\/(?:[\w-]+\.)?cloud\.appwrite\.io\/v1/,
			label: "a client for Appwrite Cloud in its code",
		},
		{ resource: /^https:\/\/(?:[\w-]+\.)?cloud\.appwrite\.io\/v1\// },
		// a site it hosts, or a function that answers with a page
		{ url: /^https?:\/\/[^/]+\.appwrite\.(?:network|global)(?:[/:]|$)/ },
	],
};
