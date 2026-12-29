export default {
	id: "countup",
	name: "CountUp.js",
	website: "https://inorganik.github.io/countUp.js/",
	npm: "countup.js",
	category: "JS library",
	signals: [
		{ js: "CountUp", weight: 50 },
		// not the copy Spectra, a WordPress plugin, carries
		{
			resource:
				/^(?!.*\/ultimate-addons-for-gutenberg\/).*(?:\/countup(?:\.umd|\.withpolyfill)?(?:\.min)?\.js|\/countup(?:\.js)?@|\/countup-[\d.]+\/)/i,
			weight: 50,
		},
		{ js: "CountUp.prototype.printValue", weight: 50 },
	],
};
