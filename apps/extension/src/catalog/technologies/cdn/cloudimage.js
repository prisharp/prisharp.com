export default {
	id: "cloudimage",
	name: "Cloudimage",
	website: "https://www.cloudimage.io",
	category: "CDN",
	// the images it serves, not the site's own scripts and styles it passes on
	signals: [
		{ resource: /\/\/[\w-]+\.cloudimg\.io\/(?![^?#]*\.(?:js|css)(?:[?#]|$))/ },
	],
};
