export default {
	id: "beui",
	name: "beUI",
	website: "https://beui.dev",
	category: "Component library",
	// ports to other frameworks write the same names
	requires: ["react"],
	signals: [
		{ dom: ".beui-text-shimmer, [data-beui-vt]" },
		{
			script: /@keyframes beui-(?:text-shimmer|rect-reveal)\b/,
			label: "its animations' names in its code",
		},
	],
};
