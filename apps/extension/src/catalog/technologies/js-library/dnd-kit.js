export default {
	id: "dnd-kit",
	name: "dnd kit",
	website: "https://dndkit.com",
	npm: "@dnd-kit/core",
	category: "JS library",
	implies: ["react"],
	signals: [
		// the text it writes for screen readers, there before anything moves
		{
			dom: "[id^='DndLiveRegion'], [id^='DndDescribedBy'], [aria-describedby^='DndDescribedBy']",
		},
	],
};
