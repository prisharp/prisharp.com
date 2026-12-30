export default {
	id: "cal-com",
	name: "Cal.com",
	website: "https://cal.com",
	category: "Forms & scheduling",
	signals: [
		// the widget's script, and the booking page it frames; a link to a
		// booking page loads neither
		{
			resource:
				/\/\/app\.cal\.com\/(?:embed\/embed\.js|[^?#]+\/embed\?[^#]*embedType=)/,
		},
		// the same script from a Cal.com a company hosts itself
		{ js: "Cal.fingerprint" },
	],
};
