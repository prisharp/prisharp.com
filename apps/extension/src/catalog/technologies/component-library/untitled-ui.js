export default {
	id: "untitled-ui",
	name: "Untitled UI",
	website: "https://www.untitledui.com/react",
	category: "Component library",
	implies: ["react", "react-aria"],
	requires: ["tailwind"],
	signals: [
		// The shadow and the loading color its React buttons carry. Its Figma kit's
		// color names, such as `bg-primary_hover`, are in other designs too.
		{ dom: "[class~='shadow-xs-skeumorphic']" },
		{ dom: "[class*='data-loading:bg-brand-solid_hover']" },
	],
};
