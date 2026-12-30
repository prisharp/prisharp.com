import react from "@vitejs/plugin-react";
import stylecent from "@stylecent/vite";
import { strToU8, zipSync } from "fflate";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite-plus";
import { brands, categories, technologies } from "extension/technologies";
import { icons as logoFiles } from "extension/icons";
import { CHROME_ONLY, firefox, SHIPPED, shipped } from "extension/firefox";
import { EVIDENCE } from "./src/landing/evidence";
import { WALL } from "./src/landing/wall-logos";
import { slug } from "./src/slug";
import { ABOUT } from "./src/technologies/about";
import { seen } from "./src/technologies/colors";
import type { Pages } from "./src/technologies/numbers";
import { examples } from "./src/technologies/pattern";
import { changes, type Compared, latest } from "./src/trends/changes";
import { CHANGELOG, releases, SINCE, type Since } from "./scripts/since";

const extension = fileURLToPath(new URL("../extension", import.meta.url));

const walk = (path: string): string[] =>
	statSync(path).isDirectory()
		? readdirSync(path).flatMap((name) => walk(join(path, name)))
		: [path];

const shippedFiles = () =>
	Object.fromEntries(
		SHIPPED.flatMap((entry) => walk(join(extension, entry)))
			.map((file) => relative(extension, file).split("\\").join("/"))
			.filter(shipped)
			.map((file) => [file, readFileSync(join(extension, file))]),
	);

const zipExtension = () => zipSync(shippedFiles());

/** The Firefox build: the same files with its own manifest, as `pnpm zip` packs it. */
const zipFirefox = () => {
	const files: Record<string, Uint8Array> = Object.fromEntries(
		Object.entries(shippedFiles()).filter(
			([file]) => !CHROME_ONLY.includes(file),
		),
	);
	files["manifest.json"] = strToU8(
		`${JSON.stringify(firefox(MANIFEST), null, "\t")}\n`,
	);
	return zipSync(files);
};

const MANIFEST = JSON.parse(
	readFileSync(join(extension, "manifest.json"), "utf8"),
);

/** The extension's version, as the store upload is named. */
const VERSION: string = MANIFEST.version;

/** The downloads' names, with the version in them. */
const ZIP = `prisharp-chrome-${VERSION}.zip`;
const FIREFOX_ZIP = `prisharp-firefox-${VERSION}.zip`;

/**
 * Serves and builds the extension ready to load: for Chromium under its
 * versioned name and under /prisharp-<version>.zip and /prisharp.zip, which
 * older links point to, and
 * for Firefox under its own name.
 */
const download = (): Plugin => {
	const zips: [string[], () => Uint8Array][] = [
		[[ZIP, `prisharp-${VERSION}.zip`, "prisharp.zip"], zipExtension],
		[[FIREFOX_ZIP], zipFirefox],
	];
	return {
		name: "prisharp-download",
		configureServer(server) {
			for (const [names, build] of zips) {
				for (const name of names) {
					server.middlewares.use(`/${name}`, (_request, response) => {
						response.setHeader("content-type", "application/zip");
						response.end(build());
					});
				}
			}
		},
		generateBundle() {
			for (const [names, build] of zips) {
				const source = build();
				for (const fileName of names) {
					this.emitFile({ type: "asset", fileName, source });
				}
			}
		},
	};
};

const CATALOG = "virtual:catalog";

/** The docs' pages under /docs/, each its own HTML entry. "" is /docs/ itself. */
const DOC_PAGES = ["", "browsers", "technologies", "permissions"];

const clip = (text: string, max = 60) => {
	const line = text.replace(/\s+/g, " ").trim();
	return line.length > max ? `${line.slice(0, max - 1)}…` : line;
};
// a regex source, readable: without its escapes
const plain = (source: string) => source.replace(/\\(.)/g, "$1");

type Signal = {
	js?: string;
	jsPrefix?: string;
	domKey?: string;
	attrPrefix?: string;
	dom?: string;
	classes?: string[];
	meta?: [string, RegExp];
	header?: [string, RegExp];
	script?: RegExp;
	resource?: RegExp;
	css?: RegExp;
	html?: RegExp;
	url?: RegExp;
	theme?: string;
	label?: string;
	weight?: number;
};

/**
 * What a signal looks for, in the words the popup shows evidence in: the
 * kind of trace and the trace. The site has no page to read, so no values.
 * Dev-server files and findings made of other findings are left out.
 */
function evidence(signal: Signal): { kind: string; text: string }[] {
	const pattern = (value: RegExp) => signal.label ?? clip(plain(value.source));
	if (signal.js) return [{ kind: "Global", text: `window.${signal.js}` }];
	if (signal.theme) {
		return [{ kind: "Theme", text: `/wp-content/themes/${signal.theme}/` }];
	}
	if (signal.jsPrefix) return [{ kind: "Global", text: `${signal.jsPrefix}…` }];
	if (signal.domKey) return [{ kind: "Element", text: `${signal.domKey}…` }];
	if (signal.attrPrefix) {
		return [{ kind: "Attribute", text: `${signal.attrPrefix}…` }];
	}
	if (signal.dom) return [{ kind: "Element", text: clip(signal.dom) }];
	if (signal.classes) {
		return [{ kind: "Classes", text: signal.classes.slice(0, 3).join(" ") }];
	}
	if (signal.meta) {
		const [name] = signal.meta;
		return [{ kind: "Meta tag", text: `<meta name="${name}">` }];
	}
	if (signal.header) {
		const [name] = signal.header;
		return [{ kind: "Header", text: name }];
	}
	if (signal.script) return [{ kind: "Script", text: pattern(signal.script) }];
	if (signal.resource) {
		return [{ kind: "Resource", text: pattern(signal.resource) }];
	}
	if (signal.css) return [{ kind: "Stylesheet", text: pattern(signal.css) }];
	if (signal.html) return [{ kind: "HTML", text: pattern(signal.html) }];
	if (signal.url) return [{ kind: "URL", text: pattern(signal.url) }];
	return [];
}

/** Every technology, without its fingerprints, in the shape the site reads. */
function entries(all = false) {
	const names = new Map(technologies.map((tech) => [tech.id, tech.name]));
	const brandNames = new Map(brands.map((brand) => [brand.id, brand.name]));
	const list = technologies.map((tech) => ({
		id: tech.id,
		name: tech.name,
		icon: tech.icon,
		category: tech.category,
		brand: tech.brand && brandNames.get(tech.brand),
		website: tech.website,
		ending: tech.ending,
		implies: (tech.implies ?? []).map((id) => names.get(id) ?? id),
		evidence: (tech.signals as Signal[])
			.flatMap((signal) =>
				evidence(signal).map((line) =>
					all && (signal.weight ?? 100) < 100 ? { ...line, weak: true } : line,
				),
			)
			.slice(0, all ? undefined : 3),
	}));
	// one with no trace of its own, like Laravel, shows what brings it in
	for (const entry of list) {
		if (entry.evidence.length > 0) continue;
		const by = technologies
			.filter((tech) => tech.implies?.includes(entry.id))
			.map((tech) => tech.name);
		entry.evidence = [{ kind: "Comes with", text: by.join(", ") }];
	}
	return list;
}

/** The release each technology first shipped in; none if it's only in the dev build. */
function shippedIn() {
	const firsts: Since = JSON.parse(readFileSync(SINCE, "utf8"));
	return new Map(
		Object.entries(firsts).flatMap(([version, ids]) =>
			ids.map((id) => [id, version] as const),
		),
	);
}

/** The technologies in no release yet, for the docs' "Recently added". */
function unreleased() {
	const added = shippedIn();
	return technologies.filter((tech) => !added.has(tech.id));
}

const hasLogo = (icon: string) => icon in logoFiles;

/**
 * Imports for these logos, each with its dark variant, and the map to them.
 * With `no-inline` in the query, each stays a file however small it is.
 */
function logoModule(icons: string[], query = "url") {
	const files = [...new Set(icons)]
		.filter(hasLogo)
		.flatMap((icon) =>
			(logoFiles as Record<string, boolean>)[icon]
				? [icon, `${icon}-dark`]
				: [icon],
		);
	const imports = files.map(
		(file, index) =>
			`import logo${index} from ${JSON.stringify(`${extension}/assets/icons/tech/${file}.svg?${query}`)};`,
	);
	const logos = files.map(
		(file, index) => `${JSON.stringify(file)}: logo${index}`,
	);
	return { imports, logos: `{ ${logos.join(", ")} }` };
}

/**
 * What every page can use: the count, the downloads and the permissions, and
 * nothing else, so a page doesn't grow with the catalog.
 */
function shared() {
	const list = entries();
	return [
		`export const count = ${list.length};`,
		`export const zip = ${JSON.stringify(`/${ZIP}`)};`,
		`export const firefoxZip = ${JSON.stringify(`/${FIREFOX_ZIP}`)};`,
		`export const permissions = ${JSON.stringify(MANIFEST.permissions)};`,
		`export const firefoxPermissions = ${JSON.stringify(firefox(MANIFEST).permissions)};`,
		`export const hostPermissions = ${JSON.stringify(MANIFEST.host_permissions ?? [])};`,
		`export const categoryCounts = ${JSON.stringify(categories.map((name) => [name, list.filter((tech) => tech.category === name).length]))};`,
		`export const recentCount = ${unreleased().length};`,
	].join("\n");
}

/** The technologies in the landing page's graph. */
const GRAPHED = ["jquery", "react", "tailwind", "nextjs", "wordpress"];

/**
 * What the landing page draws besides: the wall's names, and how many sites use
 * a few technologies, from the most popular sites down. The logos are a module
 * of their own, which loads after the page.
 */
function landing() {
	const { sites } = JSON.parse(readFileSync(COUNTS, "utf8"));
	const used = (id: string): number => sites.counts[id] ?? 0;
	// one logo can stand for several technologies: the most used names it
	const wall = WALL.map((icon) => {
		const [tech] = technologies
			.filter((tech) => (tech.icon ?? tech.id) === icon)
			.sort((a, b) => used(b.id) - used(a.id));
		if (!tech) throw new Error(`No technology has the wall's logo ${icon}`);
		return { icon, name: tech.name };
	});
	const known = (id: string) => {
		const tech = technologies.find((tech) => tech.id === id);
		if (!tech)
			throw new Error(`The landing page names ${id}, not in the catalog`);
		return tech;
	};
	const lines = GRAPHED.map((id) => ({
		id,
		name: known(id).name,
		count: used(id),
		icon: known(id).icon ?? id,
		path: addressOf(known(id).name),
		color: colorOf(id),
		values: valuesOf(id),
	}));
	const names = EVIDENCE.map(({ id }) => [id, known(id).name]);
	return [
		`export const wall = ${JSON.stringify(wall)};`,
		`export const lines = ${JSON.stringify(lines)};`,
		`export const names = ${JSON.stringify(Object.fromEntries(names))};`,
		`export const visits = ${JSON.stringify({ opened: sites.opened, to: sites.to })};`,
		`export const loadLogos = () => import(${JSON.stringify(LANDING_LOGOS)}).then((m) => m.logos);`,
	].join("\n");
}

/**
 * The landing page's logos, each in the version for a dark page. They are in
 * the module itself, as one file for each would be over a hundred requests.
 */
function landingLogos() {
	const files = [
		...new Set([...WALL, ...GRAPHED, ...EVIDENCE.map(({ id }) => id)]),
	];
	const dark = (icon: string) =>
		(logoFiles as Record<string, boolean>)[icon] ? `${icon}-dark` : icon;
	return [
		...files.map(
			(icon, index) =>
				`import logo${index} from ${JSON.stringify(`${extension}/assets/icons/tech/${dark(icon)}.svg?inline`)};`,
		),
		`export const logos = { ${files.map((icon, index) => `${JSON.stringify(icon)}: logo${index}`).join(", ")} };`,
	].join("\n");
}

/**
 * The docs' technologies page: every technology with all of its evidence and
 * the categories in the popup's order, so the list can't fall out of date.
 * Each category's logos are a module of their own, loaded as it comes into
 * view, so the page doesn't wait for all of them. Each technology carries the
 * release it first shipped in, none if it's only in the dev build so far, and
 * the stores carry the changelog's latest release.
 */
function docs() {
	const added = shippedIn();
	const store = releases(readFileSync(CHANGELOG, "utf8")).at(-1);
	return [
		`export const catalog = ${JSON.stringify(entries(true).map((tech) => ({ ...tech, since: added.get(tech.id), page: hasPage(tech.id) ? addressOf(tech.name) : undefined })))};`,
		`export const store = ${JSON.stringify(store)};`,
		...LOADERS,
		`export const recentLogos = ${loader(RECENT)};`,
	].join("\n");
}

/** What the crawl of popular sites counted, written by `pnpm crawl --report`. */
const COUNTS = fileURLToPath(
	new URL("../workbench/crawl/counts.json", import.meta.url),
);
/** Each page's numbers and example sites, written by `pnpm pages` there. */
const NUMBERED = fileURLToPath(
	new URL("../workbench/crawl/pages.json", import.meta.url),
);
/** What the top sites use together, written by `pnpm combinations` there. */
const COMBINED = fileURLToPath(
	new URL("../workbench/crawl/combinations.json", import.meta.url),
);
/** How the months compare, written by the same report once there are two. */
const COMPARED = fileURLToPath(
	new URL("../workbench/crawl/changes.json", import.meta.url),
);
const MONTHS = fileURLToPath(
	new URL("../workbench/crawl/months", import.meta.url),
);
/** The last two months compared; none while only one is counted. */
function compared() {
	if (!existsSync(COMPARED)) return undefined;
	const newest = readdirSync(MONTHS)
		.map((name) => name.replace(/\.json$/, ""))
		.reduce((a, b) => (a > b ? a : b));
	return latest(JSON.parse(readFileSync(COMPARED, "utf8")) as Compared, newest);
}
const RANKING = fileURLToPath(
	new URL("../workbench/crawl/sites.json", import.meta.url),
);

/** Whether it has a page of its own. One is called `constructor`, so not `in`. */
const hasPage = (id: string) => Object.hasOwn(ABOUT, id);

/** The address of a technology's own page. It stays once published. */
const addressOf = (name: string) => `/technologies/${slug(name)}/`;

/**
 * What tells a technology is there, as its page says it: each fingerprint as
 * the text it matches, and a header or a meta tag with the value it's known by.
 */
function traces(id: string) {
	const signals: Signal[] = technologies.find((tech) => tech.id === id)
		?.signals as Signal[];
	return signals.flatMap((signal) =>
		evidence(signal).flatMap((line) => {
			const weak = (signal.weight ?? 100) < 100 ? { weak: true } : {};
			const matched =
				signal.script ?? signal.resource ?? signal.css ?? signal.html;
			const value = (signal.header ?? signal.meta)?.[1];
			const known = value && examples(value)[0];
			const texts = signal.label
				? [line.text]
				: matched
					? examples(matched)
					: [
							!known
								? line.text
								: signal.meta
									? line.text.replace(">", ` content="${known}">`)
									: `${line.text}: ${known}`,
						];
			return texts.map((text) => ({ ...line, text, ...weak }));
		}),
	);
}

const COLORS = fileURLToPath(
	new URL("./src/technologies/colors.json", import.meta.url),
);
let logoColors: Record<string, string[]> | undefined;
/** A technology's own color, from its logo for a dark page. */
function colorOf(id: string) {
	logoColors ??= JSON.parse(readFileSync(COLORS, "utf8")) as Record<
		string,
		string[]
	>;
	const icon = technologies.find((tech) => tech.id === id)?.icon ?? id;
	return seen((logoColors[`${icon}-dark`] ?? logoColors[icon])?.[0]);
}

let numbered: Pages | undefined;
/** A page's numbers, and the sites named for its technology. */
const numbersOf = (id: string) => {
	numbered ??= JSON.parse(readFileSync(NUMBERED, "utf8")) as Pages;
	const { pages, examples } = numbered;
	const page = Object.hasOwn(pages, id) ? pages[id] : undefined;
	if (!page) {
		throw new Error(`${id} has no numbers: run pnpm pages in apps/workbench`);
	}
	return { page, sites: examples[id].map(([host]) => host) };
};

/** Its share of the sites around each place on the list, in percent. */
const valuesOf = (id: string) =>
	(numbersOf(id).page.peers.find((peer) => peer.id === id)?.bands ?? []).map(
		([, on, of]) => (of ? Math.round((1000 * on) / of) / 10 : 0),
	);

/**
 * The technologies with a page of their own, most used first: only what a list
 * of them says, as every page loads all of them.
 */
let list: ReturnType<typeof readList> | undefined;
const listed = () => (list ??= readList());
function readList() {
	const { sites, sample } = JSON.parse(readFileSync(COUNTS, "utf8"));
	const all = new Map(entries(true).map((tech) => [tech.id, tech]));
	return technologies
		.filter((tech) => hasPage(tech.id))
		.map((tech) => ({
			id: tech.id,
			name: tech.name,
			icon: tech.icon,
			category: tech.category,
			path: addressOf(tech.name),
			color: colorOf(tech.id),
			top: (sites.counts[tech.id] ?? 0) as number,
			/** What only its own page says. */
			detail: {
				website: tech.website,
				ending: tech.ending,
				implies: all.get(tech.id)?.implies,
				evidence: traces(tech.id),
				about: ABOUT[tech.id],
				small: (sample.counts[tech.id] ?? 0) as number,
			},
		}))
		.sort((a, b) => b.top - a.top);
}

function techPages() {
	const { sites, sample } = JSON.parse(readFileSync(COUNTS, "utf8"));
	const { url } = JSON.parse(readFileSync(RANKING, "utf8"));
	const list = listed().map((tech) => ({ ...tech, detail: undefined }));
	// the page says when and how many, and the counts are on each technology
	const visits = (list: object) => ({ ...list, counts: undefined });
	return [
		`export const pages = ${JSON.stringify(list)};`,
		`export const crawl = ${JSON.stringify({ url, sites: visits(sites), sample: visits(sample) })};`,
		`export const loadLogos = () => import(${JSON.stringify(LIST_LOGOS)}).then((m) => m.logos);`,
		`export const numbers = { ${list.map(({ id }) => `${JSON.stringify(id)}: () => import(${JSON.stringify(`${NUMBERS}${id}`)})`).join(", ")} };`,
	].join("\n");
}

type Combined = {
	ids: string[];
	count: number;
	sites: [host: string, rank: number][];
};
const combined = (): Combined[] =>
	JSON.parse(readFileSync(COMBINED, "utf8")).combinations;

/** How many stacks the trends page shows, before the link to all of them. */
const TASTE = 5;

/**
 * What the trends page draws: every technology on at least 1 in 100 sites of
 * either list, how many show it, and the most used stacks.
 */
function trends() {
	const all = combined();
	const stacks = all.slice(0, TASTE).map(({ ids, count }) => ({ ids, count }));
	const months = compared();
	return [
		...counted(
			new Set(stacks.flatMap(({ ids }) => ids)),
			(tech) => tech.listed,
		),
		`export const stacks = ${JSON.stringify(stacks)};`,
		`export const stackCount = ${all.length};`,
		`export const changed = ${months ? JSON.stringify(changes(months, onEnough())) : "undefined"};`,
	].join("\n");
}

/** The technologies on enough sites for the trends page's list. */
function onEnough() {
	const { sites, sample } = JSON.parse(readFileSync(COUNTS, "utf8"));
	return technologies
		.map((tech) => tech.id)
		.filter((id) => enough(sites, id) || enough(sample, id));
}

/** Whether at least 1 in 100 sites of a list show it. */
const enough = (
	list: { opened: number; counts: Record<string, number> },
	id: string,
) => (list.counts[id] ?? 0) >= list.opened / 100;

/** What the stacks page draws: each, with the sites named for it. */
function stacksPage() {
	const stacks = combined().map(({ sites, ...stack }) => ({
		...stack,
		sites: sites.map(([host]) => host),
	}));
	return [
		...counted(new Set(stacks.flatMap(({ ids }) => ids))),
		`export const stacks = ${JSON.stringify(stacks)};`,
	].join("\n");
}

/** These technologies and any others asked for, with their counts and logos, and the visits. */
function counted(
	ids: Set<string>,
	also: (tech: { listed: boolean }) => boolean = () => false,
) {
	const { sites, sample } = JSON.parse(readFileSync(COUNTS, "utf8"));
	const { url } = JSON.parse(readFileSync(RANKING, "utf8"));
	const drawn = technologies
		.map((tech) => ({
			id: tech.id,
			name: tech.name,
			icon: tech.icon ?? tech.id,
			category: tech.category,
			// one with no page of its own opens in the list of all of them
			path: hasPage(tech.id)
				? addressOf(tech.name)
				: `/docs/technologies/?t=${tech.id}#${slug(tech.category)}`,
			color: colorOf(tech.id),
			values: hasPage(tech.id) ? valuesOf(tech.id) : [],
			top: (sites.counts[tech.id] ?? 0) as number,
			small: (sample.counts[tech.id] ?? 0) as number,
		}))
		.map((tech) => ({
			...tech,
			listed: enough(sites, tech.id) || enough(sample, tech.id),
		}))
		.filter((tech) => ids.has(tech.id) || also(tech));
	const { imports, logos } = logoModule(
		drawn.map((tech) => tech.icon),
		"url&no-inline",
	);
	const visits = (list: object) => ({ ...list, counts: undefined });
	return [
		...imports,
		`export const logos = ${logos};`,
		`export const technologies = ${JSON.stringify(drawn)};`,
		`export const crawl = ${JSON.stringify({ url, sites: visits(sites), sample: visits(sample) })};`,
	];
}

/** What one technology's page needs that the list doesn't have. */
function techPage(id: string) {
	const { page, sites } = numbersOf(id);
	const { total, count, place, endings, also } = page;
	const detail = listed().find((tech) => tech.id === id)?.detail;
	// itself, then the most used others of its category that have a page
	const lines = [id, ...page.peers.map((peer) => peer.id)]
		.filter((peer, at, all) => hasPage(peer) && all.indexOf(peer) === at)
		.slice(0, 5)
		.map((peer) => ({ id: peer, values: valuesOf(peer) }));
	return [
		`export const detail = ${JSON.stringify(detail)};`,
		`export const page = ${JSON.stringify({ total, count, place, endings, also: also.filter((tech) => hasPage(tech.id)), sites, lines })};`,
	].join("\n");
}

/** The logo files of one category, or of the recently added, by file name. */
function listLogos(name: string) {
	const list =
		name === RECENT
			? unreleased()
			: technologies.filter(
					(tech) => tech.category === categories[Number(name)],
				);
	const icons = list.map((tech) => tech.icon ?? tech.id);
	const { imports, logos } = logoModule(icons);
	return [...imports, `export const logos = ${logos};`].join("\n");
}

const LANDING = `${CATALOG}/landing`;
const LANDING_LOGOS = `${LANDING}/logos`;
const ALL = `${CATALOG}/all`;
const DOCS = `${CATALOG}/docs`;
const TECH_PAGES = `${CATALOG}/pages`;
const TRENDS = `${CATALOG}/trends`;
const STACKS = `${CATALOG}/stacks`;
const NUMBERS = `${TECH_PAGES}/numbers/`;
const LIST_LOGOS = `${TECH_PAGES}/logos`;
const LOGOS = `${DOCS}/logos/`;
const RECENT = "recent";
const MODULES = [
	CATALOG,
	LANDING,
	LANDING_LOGOS,
	ALL,
	DOCS,
	TECH_PAGES,
	LIST_LOGOS,
	TRENDS,
	STACKS,
];
const FOLDERS = [LOGOS, NUMBERS];

/** Code that loads one list's logos, by the category's place or by name. */
const loader = (name: string | number) =>
	`() => import(${JSON.stringify(`${LOGOS}${name}`)}).then((m) => m.logos)`;
/** The categories in the popup's order, and what loads each one's logos. */
const LOADERS = [
	`export const categories = ${JSON.stringify(categories)};`,
	`export const logoLoaders = [${categories.map((_, index) => loader(index)).join(", ")}];`,
];

const catalog = (): Plugin => ({
	name: "prisharp-catalog",
	// the build writes each technology's page from one HTML file; the dev server
	// answers their addresses with it
	configureServer(server) {
		server.middlewares.use((request, _response, next) => {
			if (/^\/technologies\/[\w-]+\/?(?:\?|$)/.test(request.url ?? "")) {
				request.url = "/technologies/index.html";
			}
			next();
		});
	},
	resolveId: (id) =>
		MODULES.includes(id) || FOLDERS.some((folder) => id.startsWith(folder))
			? `\0${id}`
			: undefined,
	load(id) {
		if (id === `\0${CATALOG}`) return shared();
		if (id === `\0${LANDING}`) return landing();
		if (id === `\0${LANDING_LOGOS}`) return landingLogos();
		if (id === `\0${ALL}`) {
			return [
				`export const catalog = ${JSON.stringify(entries().map((tech) => ({ ...tech, page: hasPage(tech.id) ? addressOf(tech.name) : undefined })))};`,
				...LOADERS,
			].join("\n");
		}
		if (id === `\0${DOCS}`) return docs();
		if (id === `\0${TECH_PAGES}`) return techPages();
		if (id === `\0${TRENDS}`) return trends();
		if (id === `\0${STACKS}`) return stacksPage();
		if (id === `\0${LIST_LOGOS}`) {
			// in one file for every page, as one for each logo would be hundreds
			const { imports, logos } = logoModule(
				listed().map((tech) => tech.icon ?? tech.id),
				"url&no-inline",
			);
			return [...imports, `export const logos = ${logos};`].join("\n");
		}
		if (id.startsWith(`\0${NUMBERS}`)) {
			return techPage(id.slice(NUMBERS.length + 1));
		}
		if (id.startsWith(`\0${LOGOS}`)) {
			return listLogos(id.slice(LOGOS.length + 1));
		}
	},
});

export default defineConfig({
	resolve: {
		alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
	},
	plugins: [react(), stylecent(), catalog(), download()],
	build: {
		rollupOptions: {
			input: {
				main: fileURLToPath(new URL("./index.html", import.meta.url)),
				privacy: fileURLToPath(
					new URL("./privacy/index.html", import.meta.url),
				),
				trends: fileURLToPath(new URL("./trends/index.html", import.meta.url)),
				stacks: fileURLToPath(new URL("./stacks/index.html", import.meta.url)),
				media: fileURLToPath(new URL("./media/index.html", import.meta.url)),
				technologies: fileURLToPath(
					new URL("./technologies/index.html", import.meta.url),
				),
				...Object.fromEntries(
					DOC_PAGES.map((page) => [
						`docs-${page || "index"}`,
						fileURLToPath(
							new URL(
								`./docs/${page ? `${page}/` : ""}index.html`,
								import.meta.url,
							),
						),
					]),
				),
			},
		},
	},
});
