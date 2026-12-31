import {
	IconChartBar,
	IconShieldLock,
	IconStack2,
	IconVersions,
	type Icon,
} from "@tabler/icons-react";
import { categoryCounts } from "virtual:catalog";
import { catalog, categories, logoLoaders } from "virtual:catalog/all";
import { rank } from "@/famous";
import { slug } from "@/slug";
import { categoryIcon } from "./icons";

/** Something the search can finish the name of, and where it leads. */
export type Item = {
	name: string;
	/** What it is, beside its name. */
	kind: string;
	/** Its mark: a technology's logo file, or a category's or a page's icon. */
	mark: { logo: string; category: string } | { icon: Icon };
	url: string;
	/** What its row lights up in; the site's own where it has none. */
	color?: string;
};

const PAGES: [name: string, url: string, icon: Icon][] = [
	["Technologies", "/technologies/", IconStack2],
	["Trends", "/trends/", IconChartBar],
	["Stacks", "/stacks/", IconVersions],
	["Privacy", "/privacy/", IconShieldLock],
];

/**
 * Every technology, best known first, then the categories and the site's
 * pages. A technology with no page of its own opens in the list of them.
 */
export const items: Item[] = [
	...[...catalog]
		.sort((a, b) => rank(a.id) - rank(b.id))
		.map((tech) => ({
			name: tech.name,
			kind: tech.category,
			mark: { logo: tech.icon ?? tech.id, category: tech.category },
			url: tech.page ?? `/technologies/?t=${tech.id}`,
			color: tech.color,
		})),
	...[...categoryCounts]
		.sort(([a], [b]) => a.localeCompare(b, "en", { sensitivity: "base" }))
		.map(([name, count]) => ({
			name,
			kind: count === 1 ? "1 technology" : `${count} technologies`,
			mark: { icon: categoryIcon(name) },
			url: `/technologies/?category=${slug(name)}`,
		})),
	...PAGES.map(([name, url, icon]) => ({
		name,
		kind: "Page",
		mark: { icon },
		url,
	})),
];

/** A category's logo files, by file name. */
export const logosOf = (category: string) =>
	logoLoaders[categories.indexOf(category)]();
