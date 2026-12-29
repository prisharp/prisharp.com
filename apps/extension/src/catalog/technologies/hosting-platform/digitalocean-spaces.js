export default {
	id: "digitalocean-spaces",
	name: "DigitalOcean Spaces",
	website: "https://www.digitalocean.com/products/spaces",
	category: "Hosting platform",
	signals: [
		// A site's own pictures, styles, fonts and videos: the scripts there are
		// mostly other companies' tags
		{
			resource:
				/\.digitaloceanspaces\.com\/[^?#]+\.(?:avif|css|gif|jpe?g|mp4|png|svg|webm|webp|woff2?)(?:[?#]|$)/i,
		},
	],
};
