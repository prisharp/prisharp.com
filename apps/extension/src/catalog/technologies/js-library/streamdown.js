export default {
	id: "streamdown",
	name: "Streamdown",
	website: "https://streamdown.ai",
	npm: "streamdown",
	category: "JS library",
	brand: "vercel",
	implies: ["react"],
	// what it writes on each piece of the Markdown it renders
	signals: [{ dom: "[data-streamdown]" }],
};
