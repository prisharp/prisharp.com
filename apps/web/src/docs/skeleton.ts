import type { SkulletConfig } from "skullet/react";

/** How the docs' loading skeleton looks: the page's ink, faint, with a slow
 * shimmer, which holds still under reduced motion. */
export const SKELETON: NonNullable<SkulletConfig["theme"]> = {
	dark: {
		base: "rgb(238 240 245 / 0.07)",
		highlight: "rgb(238 240 245 / 0.06)",
	},
	animation: "shimmer",
	speed: "slow",
	radius: "6px",
};

/**
 * How many rows of the list fit on the screen, at their 40px least, under the
 * 280px over it. The skeletons draw only these: skullet measures and animates
 * every piece it draws, and a category of 166 held the page still for over half
 * a second.
 */
export const screenRows = () =>
	Math.max(8, Math.ceil((window.innerHeight - 280) / 40));
