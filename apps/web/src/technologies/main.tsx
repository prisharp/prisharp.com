import { StrictMode, type ReactNode } from "react";
import { IconArrowRight } from "@tabler/icons-react";
import { SkulletProvider } from "skullet/react";
import { count } from "virtual:catalog";
import {
	crawl,
	loadLogos,
	numbers,
	pages,
	type Detail,
} from "virtual:catalog/pages";
import { Band } from "@/components/band";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { LogosContext } from "@/components/logo";
import { TooltipProvider } from "@/components/tooltip";
import { LINK, Text } from "@/docs/layout";
import { SKELETON } from "@/docs/skeleton";
import { mount } from "@/mount";
import { DarkContext, useDark } from "@/theme";
import { ToolsContext } from "./board";
import { day, number, pageOf } from "./head";
import type { Drawn, Tools } from "./numbers";
import { Ranking } from "./ranking";
import { Technology } from "./technology";
import "../styles.css";

const VISITED = day(crawl.sites.to);

const QUIET =
	"as:fs d:if ai:c g:1 fs:sm c:hint td:none h:c:accent fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

/** Where the numbers come from, and what they leave out. */
function Source() {
	return (
		<Text>
			Prisharp opened the home pages of {number(crawl.sites.sites)} of the top
			10,000 sites of the{" "}
			<a href={crawl.url} className={LINK}>
				Tranco list
			</a>
			, a public ranking, on {VISITED}, and of {number(crawl.sample.sites)}{" "}
			smaller sites drawn at random from lower in it, on {day(crawl.sample.to)}.
			The shares are of the sites that showed their page, not an error or a
			block page, and addresses that lead to the same site count once. Only the
			home page was read, so a technology used on a site's other pages is not
			counted.
		</Text>
	);
}

function Index() {
	return (
		<>
			<header className="d:f fd:c g:3">
				<h1 className="m:0 ff:sans fw:400 fs:4xl @md:fs:5xl lh:1">
					The most used technologies on the web
				</h1>
				<p className="m:0 max-w:160 fs:md c:hint lh:5">
					{pages.length} of the most used, counted on{" "}
					{number(crawl.sites.opened)} popular sites, with the share of them
					that use each.
				</p>
			</header>
			<Ranking />
			<div className="max-w:160">
				<Source />
			</div>
			<a href="/trends/" className={QUIET}>
				Popular sites next to smaller ones, and what they use together
				<IconArrowRight aria-hidden="true" className="fs:0 w:4 h:4" />
			</a>
			<a href="/docs/technologies/" className={QUIET}>
				All {count} technologies Prisharp detects
				<IconArrowRight aria-hidden="true" className="w:4 h:4" />
			</a>
		</>
	);
}

/** One band of a page, across the width a board needs. */
function Page({ children }: { children: ReactNode }) {
	return (
		<div className="d:f fd:c min-h:dvh bg:paper c:label ff:mono fs:md s::bg:accent/25 s::c:label">
			<Band>
				<Header />
			</Band>
			<main className="d:f fd:c fg:1">{children}</main>
			<Band last>
				<Footer />
			</Band>
		</div>
	);
}

/** What an address's page loads: a technology's own, or the list's logos. */
export type Loaded = {
	logos: Record<string, string>;
	detail?: Detail;
	page?: Drawn;
};

const LISTED: Tools = Object.fromEntries(
	pages.map(({ id, name, icon }) => [id, { name, icon: icon ?? id }]),
);

function Technologies({ logos, detail, page }: Loaded) {
	const dark = useDark();
	const tech = pageOf(location.pathname);
	return (
		<DarkContext.Provider value={dark}>
			<LogosContext.Provider value={logos}>
				{tech && detail && page ? (
					<ToolsContext.Provider value={page.tools}>
						<Technology tech={{ ...tech, ...detail }} page={page} />
					</ToolsContext.Provider>
				) : (
					<ToolsContext.Provider value={LISTED}>
						<Page>
							<Band grow>
								<article className="d:f fd:c g:12 py:10 px:4 @md:py:14 @md:px:8">
									<Index />
								</article>
							</Band>
						</Page>
					</ToolsContext.Provider>
				)}
			</LogosContext.Provider>
		</DarkContext.Provider>
	);
}

/** An address's page, with what it draws. */
export const draw = (loaded: Loaded) => (
	<StrictMode>
		<SkulletProvider mode="system" theme={SKELETON}>
			<TooltipProvider>
				<Technologies {...loaded} />
			</TooltipProvider>
		</SkulletProvider>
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
