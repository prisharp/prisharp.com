export default {
	id: "divi",
	name: "Divi",
	website: "https://www.elegantthemes.com/gallery/divi/",
	category: "WordPress theme",
	implies: ["wordpress"],
	// a theme, with the builder of the same name inside it
	signals: [{ theme: "Divi" }, { meta: ["generator", /^Divi v\.([\d.]+)/] }],
};
