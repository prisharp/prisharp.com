export default {
	id: "runcloud",
	name: "RunCloud",
	website: "https://runcloud.io",
	category: "Hosting platform",
	signals: [
		// nginx-rc is the name of RunCloud's own build of nginx
		{ header: ["x-runcloud-cache", /./] },
		{ header: ["x-runcache-type", /./] },
		{ header: ["server", /^nginx-rc$/] },
	],
};
