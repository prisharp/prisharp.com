import { StrictMode } from "react";
import { count } from "virtual:catalog";
import {
	crawl,
	loadLogos,
	numbers,
	pages,
	type Counted,
	type Detail,
} from "virtual:catalog/pages";
import { Inner } from "@/components/page";
import { LINK, Opening, TEXT } from "@/components/section";
import { mount } from "@/mount";
import { Directory } from "./directory";
import { pageOf } from "./head";
import { Technology } from "./technology";
import { day, number } from "./words";
import "../styles.css";

/** Every technology with a page of its own. */
function Index() {
	return (
		<>
			<Opening title="What popular sites are built with">
				Counted on {number(crawl.sites.opened)} of them, on{" "}
				{day(crawl.sites.to)}. The wider the light, the larger its part of the
				category.
			</Opening>
			<Directory />
			<p className={`${TEXT} max-w:180 mt:12 fs:sm`}>
				The {pages.length} most used of the {number(count)} technologies
				Prisharp detects. The search finds the rest too. Prisharp opened the
				home pages of {number(crawl.sites.sites)} of the top 10,000 sites of the{" "}
				<a href={crawl.url} className={LINK}>
					Tranco list
				</a>
				, a public ranking, on {day(crawl.sites.to)}. The shares are of the
				sites that showed their page, not an error or a block page, and
				addresses that lead to the same site count once. Only the home page was
				read, so a technology used on a site's other pages is not counted.{" "}
				<a href="/trends/" className={LINK}>
					Compare popular sites with smaller ones
				</a>
				.
			</p>
		</>
	);
}

/** What an address's page loads: a technology's own, or the list's logos. */
export type Loaded = {
	logos: Record<string, string>;
	detail?: Detail;
	page?: Counted;
};

function Technologies({ logos, detail, page }: Loaded) {
	const tech = pageOf(location.pathname);
	const own = tech && detail && page;
	return (
		<Inner logos={logos} close={Boolean(own)}>
			{own ? <Technology tech={tech} detail={detail} page={page} /> : <Index />}
		</Inner>
	);
}

/** An address's page, with what it draws. */
export const draw = (loaded: Loaded) => (
	<StrictMode>
		<Technologies {...loaded} />
	</StrictMode>
);

/** What a technology's page draws, or the list of them all. */
export async function load(id?: string): Promise<Loaded> {
	const [logos, own] = await Promise.all([
		loadLogos(),
		id ? numbers[id]() : undefined,
	]);
	return { logos, detail: own?.detail, page: own?.page };
}

// the text the HTML came with stays until what the page draws is here
if (!import.meta.env.SSR) {
	void load(pageOf(location.pathname)?.id).then((loaded) =>
		mount(draw(loaded)),
	);
}
