// The parts of the catalog the landing page shows. They are picked at build
// time, so the page's JavaScript stays the same size however many
// technologies Prisharp learns; the full list is only in `virtual:catalog/all`.
import { icons, pictures } from "./marks";

// What the heading types and the marquee shows first. Newer technologies come
// early, as finding them is what a visitor may not expect, with well-known ones
// between them, so there is always a name to recognise. React opens the page.
const FIRST = [
	"react",
	"lovable",
	"shadcn",
	"nextjs",
	"tanstack-start",
	"v0",
	"tailwind",
	"supabase",
	"base-ui",
	"astro",
	"bolt",
	"vercel",
	"zod",
	"clerk",
	"vite",
	"rolldown",
	"motion",
	"stripe",
	"svelte",
	"polar",
	"tanstack-router",
	"vue",
	"threejs",
	"nuxt",
	"framer",
	"cloudflare",
	"solid",
	"posthog",
	"shopify",
	"webflow",
	"sentry",
	"figma",
];
/** Known for the longest: after everything else, so they show only if there's room. */
const LAST = ["angular", "wordpress", "bootstrap", "webpack", "jquery"];

const rank = (id: string) => {
	const first = FIRST.indexOf(id);
	return first === -1 ? FIRST.length + 1 + LAST.indexOf(id) : first;
};

/** How many names the heading types, and how many logos the marquee shows. */
export const TYPED_MAX = 40;
export const MARQUEE_MAX = 48;

// "Built with" fits what a site is made of, not the icons or analytics it
// adds; and only names that fit the heading's second line with the question
// mark at every width: "built with TanStack Router?" is the longest that does.
const BUILT = new Set([
	"App framework",
	"Site generator",
	"Server framework",
	"Website builder",
	"AI builder",
	"CMS",
	"E-commerce",
	"UI framework",
	"JS library",
	"UI widget",
	"Component library",
	"CSS framework",
	"CSS-in-JS",
	"Build tool",
]);

type Entry = { id: string; name: string; icon?: string; category: string };

// a stable sort keeps the catalog's order among those in neither list
const ranked = <T extends Entry>(list: T[]) =>
	[...list].sort((a, b) => rank(a.id) - rank(b.id));

/** The technologies the heading types, each with its evidence page. */
export const typed = <T extends Entry>(list: T[]) =>
	ranked(
		list.filter((tech) => BUILT.has(tech.category) && tech.name.length <= 15),
	).slice(0, TYPED_MAX);

/**
 * The technologies the marquee shows: those with a one-color mark from
 * Simple Icons, or a picture of their own logo, in the same order as the heading.
 */
export const marquee = <T extends Entry>(
	list: T[],
	hasLogo: (icon: string) => boolean,
) =>
	ranked(
		list.filter((tech) => {
			const icon = tech.icon ?? tech.id;
			return tech.id in icons || (pictures.includes(icon) && hasLogo(icon));
		}),
	).slice(0, MARQUEE_MAX);
