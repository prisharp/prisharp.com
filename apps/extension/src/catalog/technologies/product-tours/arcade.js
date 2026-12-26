export default {
	id: "arcade",
	name: "Arcade",
	website: "https://www.arcade.software",
	category: "Product tours",
	signals: [
		{ resource: /\/\/(?:app|demo)\.arcade\.software\/(?:share\/)?[\w-]{16}/ },
		{
			dom: "iframe[src*='//demo.arcade.software/'], iframe[src*='//app.arcade.software/share/']",
		},
	],
};
