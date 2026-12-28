export default {
	id: "rd-station",
	name: "RD Station",
	website: "https://www.rdstation.com",
	category: "Analytics",
	signals: [
		// the script a site's account loads, and the tracking and forms it brings
		{
			resource:
				/\/\/d335luupugsy2\.cloudfront\.net\/js\/(?:loader-scripts|lead-tracking|rdstation-forms|rdstation-popups)\//,
		},
		{ js: "RDStationTrackingCodeChecker" },
	],
};
