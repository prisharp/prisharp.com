export default {
	id: "elementskit",
	name: "ElementsKit",
	website: "https://wpmet.com/plugin/elementskit/",
	category: "WordPress plugin",
	implies: ["elementor", "wordpress"],
	signals: [{ resource: /\/wp-content\/plugins\/elementskit(?:-lite)?\// }],
};
