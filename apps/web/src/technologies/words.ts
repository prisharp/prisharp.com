import type { Numbers } from "./numbers";

/**
 * A page's headings, as you'd tell a friend. Each is picked by the numbers
 * under it, so it's true of every technology it can show for.
 */

/** 1952 as "1,952". */
export const number = (value: number) => value.toLocaleString("en");

export const sitesOf = (count: number) =>
	count === 1 ? "1 site" : `${number(count)} sites`;

/** A share in whole percent, or to a tenth under 1%. */
export const percent = (part: number, of: number) => {
	const value = of ? (100 * part) / of : 0;
	if (value === 0 || value >= 0.95) return `${Math.round(value)}%`;
	return value < 0.05 ? "<0.1%" : `${value.toFixed(1)}%`;
};

/** One of a category, as a heading calls it. */
const ONE: Record<string, string> = {
	"A/B testing": "A/B testing tool",
	Accessibility: "accessibility tool",
	"Ads & tags": "ad and tag tool",
	Analytics: "analytics tool",
	"App framework": "app framework",
	Authentication: "sign-in tool",
	Backend: "backend",
	"Bot protection": "bot protection",
	"Build tool": "build tool",
	CDN: "CDN",
	CMS: "CMS",
	"Component library": "component library",
	"Cookie consent": "cookie consent tool",
	"CSS framework": "CSS framework",
	"CSS-in-JS": "CSS-in-JS library",
	"Customer support": "customer support tool",
	"E-commerce": "online shop platform",
	"Email & push": "email and push tool",
	"Font service": "font service",
	"Forms & scheduling": "form and survey tool",
	"Hosting platform": "hosting platform",
	"Icon set": "icon set",
	"JS library": "JS library",
	Language: "server language",
	Maps: "map tool",
	Monitoring: "monitoring tool",
	Payments: "payment tool",
	Paywall: "paywall",
	Reviews: "review tool",
	"Search engine": "site search tool",
	"Server framework": "server framework",
	"Site generator": "site generator",
	Translation: "translation tool",
	"UI framework": "UI framework",
	"UI widget": "UI widget",
	"Video player": "video player",
	"Web server": "web server",
	"Website builder": "website builder",
	"WordPress plugin": "WordPress plugin",
	"WordPress theme": "WordPress theme",
};
export const one = (category: string) => ONE[category] ?? category;
/** Whether a heading can call one of these by name. */
export const called = (category: string) => Object.hasOwn(ONE, category);

/** Categories a site is said to be made of: a React site, a WordPress site. */
const MADE = ["UI framework", "App framework", "CMS", "CSS framework"];

const PLACES = [
	"",
	"second ",
	"third ",
	"fourth ",
	"fifth ",
	"sixth ",
	"seventh ",
	"eighth ",
	"ninth ",
	"tenth ",
];

/** A place past the tenth: "21st". */
function placed(place: number) {
	const end = { one: "st", two: "nd", few: "rd" } as Record<string, string>;
	const rule = new Intl.PluralRules("en", { type: "ordinal" }).select(place);
	return `${place}${end[rule] ?? "th"}`;
}

/** How many of a technology's sites, as a heading starts. */
export function many(share: number) {
	if (share >= 0.95) return "Almost every";
	if (share > 0.5) return "Most";
	if (share >= 0.25) return "Loads of";
	if (share >= 0.1) return "Plenty of";
	return "Some";
}
const sites = (share: number, name: string) =>
	`${many(share)} ${name} ${share >= 0.95 ? "site" : "sites"}`;
const use = (share: number) => (share >= 0.95 ? "uses" : "use");

type Tech = { name: string; category: string };
type Name = (id: string) => string;

export type Heading = {
	title: string;
	/** The parts of the title in the accent color, in order. */
	mark: string[];
	note?: string;
};

/** Fewer sites than this are too few to speak of what most people use. */
const MANY = 100;

export function ranking(tech: Tech, page: Numbers, name: Name): Heading {
	const { category } = tech;
	const note = `Share of sites using each ${one(category)}, by how popular the site is`;
	if (page.part) {
		const of = name(page.part.of);
		const share = page.count / page.part.count;
		return {
			title: `${sites(share, of)} ${use(share)} ${tech.name}`,
			mark: [of, tech.name],
			note,
		};
	}
	const place = page.place ?? 1;
	return {
		title:
			place === 1 && page.count >= MANY
				? `${tech.name} is the ${one(category)} most people use`
				: `${tech.name} is the ${PLACES[place - 1] ?? `${placed(place)} `}most used ${one(category)}`,
		mark: [tech.name],
		note,
	};
}

export function first(
	tech: Tech,
	page: Numbers,
	known: string[],
	examples: string[],
): Heading {
	const note = `The most visited sites that use ${tech.name}`;
	if (page.top100 >= 8) {
		return {
			title: MADE.includes(tech.category)
				? `You probably used a ${tech.name} site today`
				: `You probably used a site with ${tech.name} today`,
			mark: [tech.name],
			note,
		};
	}
	// the names people know, else the best placed sites
	const names = (known.length >= 3 ? known : examples).slice(0, 3);
	return {
		title: `${new Intl.ListFormat("en-GB").format(names)} ${names.length === 1 ? "uses" : "use"} ${tech.name}`,
		mark: [tech.name],
		note,
	};
}

/** Fewer sites than this say nothing about where a technology is used more. */
const ENOUGH = 5;

export function endings(tech: Tech, page: Numbers): Heading {
	const [top] = page.endings;
	if (!top || top.on < ENOUGH) {
		return {
			title: `Here's where ${tech.name} shows up, by domain`,
			mark: [tech.name],
		};
	}
	return {
		title: `${tech.name} is most popular on .${top.end} domains`,
		mark: [tech.name, `.${top.end}`],
	};
}

export function split(tech: Tech, page: Numbers, name: Name): Heading {
	const parts = page.split ?? [];
	// the heading is about the biggest thing built on it, whole
	const child = parts.at(-1)?.id as string;
	const count =
		page.count - (parts.find((part) => part.kind === "not")?.count ?? 0);
	const only = parts.find((part) => part.kind === "only")?.count ?? 0;
	const share = (count - only) / page.count;
	return {
		title: `${sites(share, tech.name)} ${use(share)} ${name(child)}`,
		mark: [tech.name, name(child)],
	};
}

/** Two shares, of the top sites and of the smaller ones, side by side. */
export function sizes(
	tech: Tech,
	[topOn, topOf]: [on: number, of: number],
	[smallOn, smallOf]: [on: number, of: number],
): Heading {
	const top = topOn / topOf;
	const small = smallOn / smallOf;
	// how far apart the two are, in how much chance alone moves them
	const all = (topOn + smallOn) / (topOf + smallOf);
	const chance = Math.sqrt(all * (1 - all) * (1 / topOf + 1 / smallOf));
	const apart = top >= small * 1.25 || small >= top * 1.25;
	if (smallOn < ENOUGH || (apart && Math.abs(top - small) < 2 * chance)) {
		return {
			title: `Here's ${tech.name} on big sites and small ones`,
			mark: [tech.name],
		};
	}
	return {
		title:
			top >= small * 1.25
				? `Big sites use ${tech.name} more than small ones`
				: small >= top * 1.25
					? `Small sites use ${tech.name} more than big ones`
					: `Big and small sites use ${tech.name} about as much`,
		mark: [tech.name],
	};
}

export function also(tech: Tech, page: Numbers, name: Name): Heading {
	const [top] = page.also;
	const share = top.count / page.count;
	return {
		title: `${sites(share, tech.name)} also ${use(share)} ${name(top.id)}`,
		mark: [tech.name, name(top.id)],
		note: "Other tools found on the same sites",
	};
}

export const companies = (tech: Tech): Heading => ({
	title: `See what big companies use with ${tech.name}`,
	mark: [tech.name],
});
