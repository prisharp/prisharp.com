export default {
	id: "malihu-scrollbar",
	name: "malihu custom scrollbar",
	website: "https://manos.malihu.gr/jquery-custom-content-scroller/",
	npm: "malihu-custom-scrollbar-plugin",
	category: "UI widget",
	implies: ["jquery"],
	signals: [
		// It sets this to true once it has loaded
		{ js: "mCustomScrollbar" },
	],
};
