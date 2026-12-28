export default {
	id: "lead-forensics",
	name: "Lead Forensics",
	website: "https://www.leadforensics.com",
	category: "Analytics",
	signals: [
		{ resource: /\/\/secure\.leadforensics\.com\/js\/\d+\.js/ },
		// the visit it reports, whichever of its many domains the script is on
		{ resource: /\/Track\/Capture\.aspx\?(?:[^#]*&)?trk_user=\d/ },
		{
			script: /["'`]lfuuid=["'`]|webeoLfClientId[|]{2}/,
			label: "Lead Forensics' visitor id",
		},
		// the two halves of the code a site pastes, on one of those domains: the
		// script and the image for a browser without scripts, each named for the
		// account's number. Neither says enough alone
		{
			resource: /^https:\/\/(?:secure|www)\.[\w-]+\.com\/js\/\d{5,6}\.js$/,
			weight: 50,
		},
		{
			html: /<img[^>]+src="?https:\/\/(?:secure|www)\.[\w-]+\.com\/\d{5,6}\.png["?\s]/,
			weight: 50,
		},
	],
};
