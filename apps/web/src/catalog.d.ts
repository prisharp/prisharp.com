/** That it is shutting down, or no longer supported: see `endingOf`. */
type Ending = { label: string; date: string; source: string };

/** A technology Prisharp detects, without the fingerprints. */
type CatalogEntry = {
	id: string;
	name: string;
	icon?: string;
	category: string;
	website: string;
	/** The name of the brand it is grouped under in the popup, when it has one. */
	brand?: string;
	ending?: Ending;
	/** The names of what it brings in. */
	implies: string[];
	/** Up to three traces Prisharp looks for, without values; all of them in the docs. */
	evidence: {
		kind: string;
		text: string;
		/** Counts half, so it needs a second trace. Only in the docs. */
		weak?: boolean;
	}[];
};

/** What every page can use, the same size however big the catalog. */
declare module "virtual:catalog" {
	/** How many technologies Prisharp detects. */
	export const count: number;
	/** The zip download's path, named after the extension's version. */
	export const zip: string;
	/** The Firefox build's zip, named the same way. */
	export const firefoxZip: string;
	/** What each build asks the browser for, from its manifest. */
	export const permissions: string[];
	export const firefoxPermissions: string[];
	/** The sites Prisharp may read, for the count on the toolbar icon. */
	export const hostPermissions: string[];
	/** Each category with how many technologies it holds, in the popup's order. */
	export const categoryCounts: [string, number][];
	/** How many technologies are in no release yet, only in the dev build. */
	export const recentCount: number;
}

/** What the landing page draws. */
declare module "virtual:catalog/landing" {
	/** The wall's logos, by file name, each with the technology it stands for. */
	export const wall: { icon: string; name: string }[];
	/** The graph's technologies, most used first. */
	export const lines: (import("./components/graph/graph").Line & {
		/** How many of the top sites that showed their page have it. */
		count: number;
	})[];
	/** The names of the technologies whose evidence it can show, by id. */
	export const names: Record<string, string>;
	/** How many top sites showed their page, and the last day, as 2026-12-13. */
	export const visits: { opened: number; to: string };
	/** Loads the URL of every logo the page draws, by file name. */
	export const loadLogos: () => Promise<Record<string, string>>;
}

/** Every technology. Not for the landing page, which would grow with it. */
declare module "virtual:catalog/all" {
	export const catalog: (CatalogEntry & {
		/** The address of its own page, if it has one: /technologies/next-js/. */
		page?: string;
	})[];
	/** The categories, in the order the popup lists them. */
	export const categories: string[];
	/** Loads one category's logo files, by file name, in the order of `categories`. */
	export const logoLoaders: (() => Promise<Record<string, string>>)[];
}

/** The technologies with a page of their own, most used first. */
declare module "virtual:catalog/pages" {
	/** What a list of them says. Every page loads all of these, so no more. */
	export type Listed = {
		id: string;
		name: string;
		icon?: string;
		category: string;
		/** Its address: /technologies/next-js/. */
		path: string;
		/** Its logo's color, as it's seen on the page. */
		color: string;
		/** How many of the top sites that showed their page have it. */
		top: number;
	};
	/** What only its own page says. */
	export type Detail = Pick<
		CatalogEntry,
		"website" | "ending" | "implies" | "evidence"
	> & {
		/** What it is, in a sentence or two. */
		about: string;
		/** How many of the smaller sites that showed their page have it. */
		small: number;
	};
	/** What it counts, out of `total` sites that showed their page. */
	export type Counted = {
		total: number;
		count: number;
		/** Its place in its category; none for a part of one there, like a plugin. */
		place?: number;
		/** How many of the sites with each domain ending have it. */
		endings: { end: string; on: number; sites: number }[];
		/** What its sites use most often besides it. */
		also: { id: string; count: number }[];
		/** The best placed of its sites, by name. */
		sites: string[];
		/** It and others of its category, with their share around each place. */
		lines: { id: string; values: number[] }[];
	};
	type List = {
		/** How many sites were visited, and how many showed their page. */
		sites: number;
		opened: number;
		/** The first and last day of the visits, as 2026-12-13. */
		from: string;
		to: string;
	};
	export const pages: Listed[];
	/** The visits the counts come from: the top sites and the smaller ones. */
	export const crawl: { url: string; sites: List; sample: List };
	/** Loads the URL of every logo the pages draw, by file name. */
	export const loadLogos: () => Promise<Record<string, string>>;
	/** Loads what a page draws, by the technology's id. */
	export const numbers: Record<
		string,
		() => Promise<{
			detail: Detail;
			page: Counted;
		}>
	>;
}

/** What the trends page draws. */
declare module "virtual:catalog/trends" {
	export type Trend = {
		id: string;
		name: string;
		/** Its logo's file name. */
		icon: string;
		category: string;
		/** The address of its own page, or its place in the docs' list. */
		path: string;
		color: string;
		/** Its share around each place on the list; none without a page of its own. */
		values: number[];
		/** How many of the top sites that showed their page have it, and of the smaller. */
		top: number;
		small: number;
		/** Whether it's on enough sites for the list, not only in a stack. */
		listed: boolean;
	};
	export const technologies: Trend[];
	/** The few stacks on the most top sites, and how many there are in all. */
	export const stacks: { ids: string[]; count: number }[];
	export const stackCount: number;
	/** What changed since the month before; none while only one is counted. */
	export const changed: import("./trends/changes").Changes | undefined;
	export const crawl: typeof import("virtual:catalog/pages").crawl;
	export const logos: Record<string, string>;
}

/** What the stacks page draws. */
declare module "virtual:catalog/stacks" {
	export type Trend = import("virtual:catalog/trends").Trend;
	export type Stack = {
		ids: string[];
		/** How many of the top sites show all of them, and the few that are named. */
		count: number;
		sites: string[];
	};
	/** Every technology in a stack. */
	export const technologies: Trend[];
	/** What the top sites use together, most sites first. */
	export const stacks: Stack[];
	export const crawl: typeof import("virtual:catalog/pages").crawl;
	export const logos: Record<string, string>;
}

/** The docs' list: every technology with all of its evidence. */
declare module "virtual:catalog/docs" {
	export const catalog: (CatalogEntry & {
		/** The release it first shipped in; none while it's only in the dev build. */
		since?: string;
		/** The address of its own page, if it has one: /technologies/next-js/. */
		page?: string;
	})[];
	/** The release in the stores: the latest in the changelog. */
	export const store: string;
	/** The categories, in the order the popup lists them. */
	export const categories: string[];
	/** Loads one category's logo files, by file name, in the order of `categories`. */
	export const logoLoaders: (() => Promise<Record<string, string>>)[];
	/** Loads the logo files of the technologies in no release yet. */
	export const recentLogos: () => Promise<Record<string, string>>;
}
