export default {
	id: "layerslider",
	name: "LayerSlider",
	website: "https://layerslider.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		{ meta: ["generator", /^Powered by LayerSlider ([\d.]+)/] },
		{ resource: /\/wp-content\/plugins\/LayerSlider\// },
	],
};
