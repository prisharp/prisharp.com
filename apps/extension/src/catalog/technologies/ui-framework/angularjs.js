export default {
	id: "angularjs",
	name: "AngularJS",
	website: "https://angularjs.org",
	npm: "angular",
	category: "UI framework",
	ending: {
		label: "No longer supported",
		date: "2022-01",
		source: "https://docs.angularjs.org/misc/version-support-status",
	},
	signals: [
		// AngularJS is 1.x; Angular, its successor, sets no such global
		{ js: "angular.version.full", value: /^1\./, version: true },
		{ dom: "[ng-app], [data-ng-app]", weight: 50 },
		// what it adds to the elements it binds, unless debug info is off
		{ classes: ["ng-scope", "ng-binding", "ng-isolate-scope"], weight: 50 },
	],
};
