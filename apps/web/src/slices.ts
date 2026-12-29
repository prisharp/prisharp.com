// The part of the catalog every page can use. It is picked at build time, so a
// page's JavaScript stays the same size however many technologies Prisharp
// learns; the full list is only in `virtual:catalog/all`.

// What comes first: newer technologies early, with well-known ones between
// them, so there is always a name to recognise. React opens the list.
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

/** How many there are. */
export const TYPED_MAX = 40;

// what a site is made of, not the icons or analytics it adds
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

/** The best known technologies a site is built with, by a name that is short. */
export const typed = <T extends Entry>(list: T[]) =>
	ranked(
		list.filter((tech) => BUILT.has(tech.category) && tech.name.length <= 15),
	).slice(0, TYPED_MAX);
