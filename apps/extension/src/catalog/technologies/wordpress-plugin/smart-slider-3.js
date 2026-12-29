export default {
	id: "smart-slider-3",
	name: "Smart Slider 3",
	website: "https://smartslider3.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{
			resource:
				/\/wp-content\/plugins\/(?:smart-slider-3|nextend-smart-slider3-pro)\//,
		},
	],
};
