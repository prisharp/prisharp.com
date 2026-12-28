export default {
	id: "magnolia",
	name: "Magnolia",
	website: "https://www.magnolia-cms.com",
	category: "CMS",
	signals: [
		{ header: ["x-magnolia-registration", /./] },
		// the files of one of its modules. Other software has a /.resources/
		// folder too, without webresources in it
		{ resource: /\/\.resources\/[^/?#]+\/webresources\// },
		// its resized images
		{ resource: /\/\.imaging\/(?:default|flex|focalpoint|stk)\// },
	],
};
