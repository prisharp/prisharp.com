export default {
	id: "daterangepicker",
	name: "Date Range Picker",
	website: "https://www.daterangepicker.com",
	npm: "daterangepicker",
	category: "UI widget",
	implies: ["jquery"],
	signals: [
		{ js: "daterangepicker", weight: 50 },
		{ classes: ["daterangepicker"], weight: 50 },
		{ resource: /\/daterangepicker(?:\.min)?\.js/, weight: 50 },
		{ js: "daterangepicker.prototype.updateCalendars", weight: 50 },
	],
};
