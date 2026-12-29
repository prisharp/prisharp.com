import { type ReactNode, StrictMode, useState } from "react";
import { Meter } from "@base-ui/react/meter";
import { IconArrowRight } from "@tabler/icons-react";
import {
	combinations,
	combined,
	crawl,
	logos,
	type Trend,
} from "virtual:catalog/trends";
import { Band } from "@/components/band";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { LogosContext } from "@/components/logo";
import Select from "@/components/ui/select";
import { LINK, Text } from "@/docs/layout";
import { Combination, More, Name, Title } from "@/combinations/row";
import { mount } from "@/mount";
import { DarkContext, useDark } from "@/theme";
import { day, share } from "@/technologies/head";
import { number, sitesOf } from "@/technologies/words";
import {
	byId,
	CATEGORIES,
	FIRST,
	MOST,
	ORDERS,
	ranked,
	smallShare,
	topShare,
} from "./trends";
import "../styles.css";

/** How many rows a list shows before it's asked for all. */
const SOME = 20;

/** The month of the visits, as "December 2026". */
const MONTH = day(crawl.sites.to).replace(/^\d+ /, "");

/** A choice kept under the name it shows. */
const same = (name: string) => ({ value: name, label: name });

/** The colors of the two lists: the accent, and the quiet grey beside it. */
const POPULAR = "bg:accent";
const SMALLER = "bg:hint";

const Bar = ({ value, color }: { value: number; color: string }) => (
	<Meter.Root value={value} max={MOST}>
		<Meter.Track className="h:1">
			<Meter.Indicator className={color} />
		</Meter.Track>
	</Meter.Root>
);

function Key({ color, children }: { color: string; children: ReactNode }) {
	return (
		<span className="d:if ai:c g:2">
			<span aria-hidden="true" className={`w:2 h:2 fs:0 ${color}`} />
			{children}
		</span>
	);
}

/** One list's figure in a row: the share, over how many sites that is. */
const Figure = ({ count, of }: { count: number; of: number }) => (
	<td className="p:0 py:3 pl:3 va:t ta:r fs:sm ws:nw">
		{share(count, of)}
		<span className="d:b fs:xs c:hint">{sitesOf(count)}</span>
	</td>
);

/** Every technology on enough sites, on popular sites and smaller ones. */
function Used() {
	const [order, setOrder] = useState(FIRST);
	const [category, setCategory] = useState("");
	const [all, setAll] = useState(false);
	const list = ranked(order, category);
	const shown = all ? list : list.slice(0, SOME);
	return (
		<section className="d:f fd:c g:5">
			<Title>Here&rsquo;s what popular sites and smaller ones use</Title>
			<div className="d:f fd:c g:3 @sm:fd:r">
				<Select
					label="Order"
					options={Object.keys(ORDERS).map(same)}
					value={order}
					onChange={setOrder}
				/>
				<Select
					label="Category"
					options={[
						{ value: "", label: "All categories" },
						...CATEGORIES.map(same),
					]}
					value={category}
					onChange={setCategory}
				/>
			</div>
			<table className="w:100% bc:c">
				<thead>
					<tr className="bbw:1 bbc:line fs:xs c:hint">
						<th scope="col" className="p:0 pb:2 ta:l fw:400">
							Technology
						</th>
						<th scope="col" className="p:0 pb:2 pl:3 ta:r fw:400">
							<Key color={POPULAR}>Popular</Key>
						</th>
						<th scope="col" className="p:0 pb:2 pl:3 ta:r fw:400">
							<Key color={SMALLER}>Smaller</Key>
						</th>
					</tr>
				</thead>
				<tbody>
					{shown.map((tech) => (
						<tr key={tech.id} className="bbw:1 bbc:line">
							<th scope="row" className="w:100% p:0 py:3 va:t ta:l fw:400">
								<Name tech={tech} />
								{/* the figures beside them say the same */}
								<div aria-hidden="true" className="d:f fd:c g:1 mt:2">
									<Bar value={topShare(tech)} color={POPULAR} />
									<Bar value={smallShare(tech)} color={SMALLER} />
								</div>
							</th>
							<Figure count={tech.top} of={crawl.sites.opened} />
							<Figure count={tech.small} of={crawl.sample.opened} />
						</tr>
					))}
				</tbody>
			</table>
			{list.length > shown.length && (
				<More count={list.length} onClick={() => setAll(true)} />
			)}
			<Text>
				Only technologies on at least 1 in 100 of the popular sites or of the
				smaller ones are here. Only {number(crawl.sample.opened)} smaller sites
				showed their page, so a few sites more or less can move their share.
			</Text>
		</section>
	);
}

/** The combinations on the most popular sites, and the way to all of them. */
function Together() {
	return (
		<section className="d:f fd:c g:5">
			<Title>Here&rsquo;s what popular sites use together</Title>
			<ul className="m:0 p:0 sst:none btw:1 btc:line">
				{combinations.map(({ ids, count }) => (
					<Combination
						key={ids.join()}
						tools={ids.map((id) => byId.get(id) as Trend)}
						count={count}
					/>
				))}
			</ul>
			<a
				href="/combinations/"
				className="as:fs d:if ai:c g:1 fs:sm c:hint td:none h:c:accent fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus"
			>
				All {combined} combinations
				<IconArrowRight aria-hidden="true" className="w:4 h:4" />
			</a>
		</section>
	);
}

/** Where the numbers come from, and what they can't say. */
function Counted() {
	return (
		<section className="d:f fd:c g:4 max-w:160">
			<Title>How the sites were counted</Title>
			<Text>
				Prisharp visited the home pages of {number(crawl.sites.sites)} of the
				top 10,000 sites of the{" "}
				<a href={crawl.url} className={LINK}>
					Tranco list
				</a>
				, a public ranking, on {day(crawl.sites.to)}, and{" "}
				{number(crawl.sites.opened)} different sites showed theirs. Those are
				the popular ones. The smaller ones are {number(crawl.sample.sites)}{" "}
				drawn at random from places 100,001 to 1,000,000, visited on{" "}
				{day(crawl.sample.to)}, and {number(crawl.sample.opened)} showed their
				page. Adult, betting, piracy and scam sites are left out.
			</Text>
			<Text>
				The real numbers are higher. Only home pages were read, sites that
				answered with an error or blocked the visit are left out, and a tool
				that runs only on the server leaves nothing to see. None of this comes
				from people who use the extension.
			</Text>
			<Text>
				{MONTH} is the first month counted. Once the same sites are visited
				again, this page will show what changed.
			</Text>
		</section>
	);
}

function Trends() {
	const dark = useDark();
	return (
		<DarkContext.Provider value={dark}>
			<LogosContext.Provider value={logos}>
				<div className="d:f fd:c min-h:dvh bg:paper c:label ff:mono fs:md s::bg:accent/25 s::c:label">
					<Band>
						<Header />
					</Band>
					<main className="d:f fd:c fg:1">
						<Band grow>
							<article className="d:f fd:c g:16 py:10 px:4 @md:py:14 @md:px:8">
								<header className="d:f fd:c g:3">
									<h1 className="m:0 ff:sans fw:400 fs:4xl @md:fs:5xl lh:1">
										What websites are built with
									</h1>
									<p className="m:0 max-w:160 fs:md c:hint lh:5">
										Prisharp visited {number(crawl.sites.sites)} popular sites
										and {number(crawl.sample.sites)} smaller ones in {MONTH},
										and counted what each one uses.
									</p>
								</header>
								<Used />
								<Together />
								<Counted />
								<a
									href="/technologies/"
									className="as:fs d:if ai:c g:1 fs:sm c:hint td:none h:c:accent fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus"
								>
									Look up one technology
									<IconArrowRight aria-hidden="true" className="w:4 h:4" />
								</a>
							</article>
						</Band>
					</main>
					<Band last>
						<Footer />
					</Band>
				</div>
			</LogosContext.Provider>
		</DarkContext.Provider>
	);
}

export const page = mount(
	<StrictMode>
		<Trends />
	</StrictMode>,
);
