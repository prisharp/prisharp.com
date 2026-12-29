export default {
	id: "rive",
	name: "Rive",
	website: "https://rive.app",
	npm: "@rive-app/canvas",
	category: "JS library",
	signals: [
		{ js: "rive.RuntimeLoader" },
		{ resource: /\/@rive-app\/(?:canvas|webgl)[\w-]*@(\d+\.\d+\.\d+)?/ },
	],
};
