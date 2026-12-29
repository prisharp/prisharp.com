import { CATEGORIES } from "./category";

/**
 * The categories by what they do for a site, in words that need no knowledge
 * of code. The popup keeps its own order; only the docs' index is grouped.
 */
export const GROUP_NAMES: Record<string, string[]> = {
	"Websites & stores": [
		"AI builder",
		"CMS",
		"E-commerce",
		"Website builder",
		"WordPress plugin",
		"WordPress theme",
	],
	"Code & frameworks": [
		"App framework",
		"Build tool",
		"JS library",
		"Language",
		"Server framework",
		"Site generator",
		"UI framework",
	],
	"Design & interface": [
		"Component library",
		"CSS framework",
		"CSS-in-JS",
		"Font service",
		"Icon set",
		"UI widget",
	],
	"Page features": [
		"Accessibility",
		"Code editor",
		"Comments",
		"Forms & scheduling",
		"Maps",
		"Search engine",
		"Translation",
		"Video player",
	],
	"Hosting & servers": [
		"Backend",
		"CDN",
		"Hosting platform",
		"Monitoring",
		"Web server",
	],
	"Marketing & analytics": [
		"A/B testing",
		"Ads & tags",
		"Analytics",
		"Email & push",
		"Reviews",
	],
	"Business tools": [
		"Customer support",
		"Hiring",
		"Payments",
		"Paywall",
		"Product tours",
	],
	"Privacy & security": ["Authentication", "Bot protection", "Cookie consent"],
};

export type Group = {
	name: string;
	/** How many technologies its categories hold together. */
	count: number;
	/** Its categories with their counts, A to Z. */
	categories: [string, number][];
};

export const GROUPS: Group[] = Object.entries(GROUP_NAMES).map(
	([name, names]) => {
		const categories = CATEGORIES.filter(([category]) =>
			names.includes(category),
		);
		return {
			name,
			count: categories.reduce((sum, [, count]) => sum + count, 0),
			categories,
		};
	},
);

/** The group a category is in; none for the recently added. */
export const groupOf = (category: string) =>
	GROUPS.find(({ categories }) =>
		categories.some(([name]) => name === category),
	)?.name;
