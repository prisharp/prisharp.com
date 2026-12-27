export default {
	id: "metaslider",
	name: "MetaSlider",
	website: "https://www.metaslider.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/ml-slider(?:-pro)?\// }],
};
