export default {
	id: "weborama",
	name: "Weborama",
	website: "https://www.weborama.com",
	category: "Ads & tags",
	signals: [
		{
			resource:
				/\/\/cstatic\.weborama\.com\/bigsea\/contextual\/v\d+\/weboctx\.min\.js/,
		},
		{
			resource:
				/\/\/cstatic\.weborama-tech\.ru\/js\/wam\/customers\/wamfactory_\w+/,
		},
	],
};
