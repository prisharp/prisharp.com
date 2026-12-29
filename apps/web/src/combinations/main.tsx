import { StrictMode, useState } from "react";
import { IconArrowRight } from "@tabler/icons-react";
import { crawl, logos, type Trend } from "virtual:catalog/combinations";
import { Band } from "@/components/band";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { LogosContext } from "@/components/logo";
import Select from "@/components/ui/select";
import { LINK, Text } from "@/docs/layout";
import { mount } from "@/mount";
import { day } from "@/technologies/head";
import { SiteDrawer, type List } from "@/technologies/sites";
import { number } from "@/technologies/words";
import { DarkContext, useDark } from "@/theme";
import { partners, together } from "./combinations";
import { Combination, More, Title } from "./row";
import "../styles.css";

/** How many rows show before it's asked for all. */
const SOME = 30;

const VISITED = day(crawl.sites.to);

const choices = (any: string, list: Trend[]) => [
	{ value: "", label: any },
	...list.map(({ id, name }) => ({ value: id, label: name })),
];

/** Every combination, or those with one or two technologies picked. */
function Combinations({ onOpen }: { onOpen: (list: List) => void }) {
	const [first, setFirst] = useState("");
	const [second, setSecond] = useState("");
	const [all, setAll] = useState(false);
	const list = together(first, second);
	const shown = all ? list : list.slice(0, SOME);
	return (
		<section className="d:f fd:c g:5">
			<div className="d:f fd:c g:3 @sm:fd:r">
				<Select
					label="Technology"
					options={choices("Any technology", partners())}
					value={first}
					onChange={(id) => {
						setFirst(id);
						setSecond("");
					}}
				/>
				{first && (
					<Select
						label="Used with"
						options={choices("With any other", partners(first))}
						value={second}
						onChange={setSecond}
					/>
				)}
			</div>
			<ul className="m:0 p:0 sst:none btw:1 btc:line">
				{shown.map(({ tools, count, sites }) => (
					<Combination
						key={tools.map((tech) => tech.id).join()}
						tools={tools}
						count={count}
						onOpen={() =>
							onOpen({
								name: tools.map((tech) => tech.name).join(" + "),
								count,
								sites,
							})
						}
					/>
				))}
			</ul>
			{list.length > shown.length && (
				<More count={list.length} onClick={() => setAll(true)} />
			)}
		</section>
	);
}

/** Which combinations are here, and where the numbers come from. */
function Counted() {
	return (
		<section className="d:f fd:c g:4 max-w:160">
			<Title>How the combinations were counted</Title>
			<Text>
				Prisharp visited the home pages of {number(crawl.sites.sites)} of the
				top 10,000 sites of the{" "}
				<a href={crawl.url} className={LINK}>
					Tranco list
				</a>
				, a public ranking, on {VISITED}, and {number(crawl.sites.opened)}{" "}
				different sites showed theirs.
			</Text>
			<Text>
				A combination is two or three technologies: what a site is built on,
				such as Next.js or WordPress, and what goes with it. Each is on at least
				20 sites, and any two in it show up together at least twice as often as
				by chance. What always comes along, such as React with Next.js, is left
				out.
			</Text>
			<Text>
				Press a number of sites to see up to 10 of them. Only sites that
				Prisharp already names on a technology&rsquo;s page are shown.
			</Text>
		</section>
	);
}

function Page() {
	const dark = useDark();
	const [list, setList] = useState<List | null>(null);
	const [open, setOpen] = useState(false);
	const [host, setHost] = useState<HTMLElement | null>(null);
	return (
		<DarkContext.Provider value={dark}>
			<LogosContext.Provider value={logos}>
				<div
					ref={setHost}
					className="d:f fd:c min-h:dvh bg:paper c:label ff:mono fs:md s::bg:accent/25 s::c:label"
				>
					<Band>
						<Header />
					</Band>
					<main className="d:f fd:c fg:1">
						<Band grow>
							<article className="d:f fd:c g:12 py:10 px:4 @md:py:14 @md:px:8">
								<header className="d:f fd:c g:3">
									<h1 className="m:0 ff:sans fw:400 fs:4xl @md:fs:5xl lh:1">
										The most used combinations of technologies
									</h1>
									<p className="m:0 max-w:160 fs:md c:hint lh:5">
										What {number(crawl.sites.opened)} popular sites use
										together, most sites first. Pick a technology to see what
										goes with it.
									</p>
								</header>
								<Combinations
									onOpen={(next) => {
										setList(next);
										setOpen(true);
									}}
								/>
								<Counted />
								<a
									href="/trends/"
									className="as:fs d:if ai:c g:1 fs:sm c:hint td:none h:c:accent fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus"
								>
									Popular sites next to smaller ones
									<IconArrowRight aria-hidden="true" className="w:4 h:4" />
								</a>
							</article>
						</Band>
					</main>
					<Band last>
						<Footer />
					</Band>
					{host && (
						<SiteDrawer
							list={list}
							note={`Found on their home pages on ${VISITED}.`}
							visited={VISITED}
							container={host}
							open={open}
							onOpenChange={setOpen}
						/>
					)}
				</div>
			</LogosContext.Provider>
		</DarkContext.Provider>
	);
}

export const page = mount(
	<StrictMode>
		<Page />
	</StrictMode>,
);
