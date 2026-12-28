import { type ReactNode, StrictMode, useState } from "react";
import { IconArrowRight, IconChevronDown } from "@tabler/icons-react";
import { crawl, logos, type Trend } from "virtual:catalog/trends";
import { Band } from "@/components/band";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Logo, LogosContext } from "@/components/logo";
import Button from "@/components/ui/button";
import { LINK, Text } from "@/docs/layout";
import { mount } from "@/mount";
import { DarkContext, useDark } from "@/theme";
import { day, share } from "@/technologies/head";
import { number, percent, sitesOf } from "@/technologies/words";
import {
	CATEGORIES,
	FIRST,
	MOST,
	ORDERS,
	ranked,
	smallShare,
	TOGETHER,
	together,
	topShare,
} from "./trends";
import "../styles.css";

/** How many rows a list shows before it's asked for all. */
const SOME = 20;

/** The month of the visits, as "December 2026". */
const MONTH = day(crawl.sites.to).replace(/^\d+ /, "");

function Title({ children }: { children: ReactNode }) {
	return <h2 className="m:0 ff:sans fw:400 fs:3xl lh:2">{children}</h2>;
}

/** A menu to pick one from, drawn as the site's other fields. */
function Select({
	label,
	value,
	onChange,
	children,
}: {
	label: string;
	value: string;
	onChange: (value: string) => void;
	children: ReactNode;
}) {
	return (
		<span className="p:r d:f ai:c w:100% @sm:w:72">
			<select
				aria-label={label}
				value={value}
				onChange={(event) => onChange(event.target.value)}
				data-select
				className="w:100% h:9 pl:3 pr:9 m:0 bg:field bs-o:key c:label ff:mono fs:md @sm:fs:sm bw:1 bc:rim c:p fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus"
			>
				{children}
			</select>
			<IconChevronDown
				aria-hidden="true"
				className="p:a r:3 w:4 h:4 c:hint pe:none"
			/>
		</span>
	);
}

/** A technology's logo, or its first letter when it has none. */
function Mark({ tech }: { tech: Trend }) {
	if (tech.icon in logos)
		return <Logo name={tech.icon} lazy className="d:b fs:0 w:5 h:5" />;
	return (
		<span
			aria-hidden="true"
			className="d:f ai:c jc:c fs:0 w:5 h:5 bg:well c:hint fs:sm"
		>
			{tech.name[0]}
		</span>
	);
}

/** Its name, as a link when it has a page of its own. */
function Name({ tech }: { tech: Trend }) {
	const name = (
		<>
			<Mark tech={tech} />
			<span className="min-w:0 ow:bw">{tech.name}</span>
		</>
	);
	const look = "d:if ai:c g:2 min-w:0 fs:sm c:label";
	if (!tech.path) return <span className={look}>{name}</span>;
	return (
		<a
			href={tech.path}
			className={`${look} td:none h:c:accent fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus`}
		>
			{name}
		</a>
	);
}

/** The rest of a list, a press away. */
function More({ count, onClick }: { count: number; onClick: () => void }) {
	return (
		<Button
			variant="secondary"
			size="sm"
			shape="none"
			className="as:fs"
			onClick={onClick}
		>
			Show all {count}
		</Button>
	);
}

/** The colors of the two lists: the accent, and the quiet grey beside it. */
const POPULAR = "bg:accent";
const SMALLER = "bg:hint";

const Bar = ({ value, color }: { value: number; color: string }) => (
	<span
		className={`d:b h:1 ${color}`}
		style={{ width: `${(100 * value) / MOST}%` }}
	/>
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
				<Select label="Order" value={order} onChange={setOrder}>
					{Object.keys(ORDERS).map((name) => (
						<option key={name}>{name}</option>
					))}
				</Select>
				<Select label="Category" value={category} onChange={setCategory}>
					<option value="">All categories</option>
					{CATEGORIES.map((name) => (
						<option key={name}>{name}</option>
					))}
				</Select>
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
								<span aria-hidden="true" className="d:f fd:c g:1 mt:2">
									<Bar value={topShare(tech)} color={POPULAR} />
									<Bar value={smallShare(tech)} color={SMALLER} />
								</span>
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

/** What the popular sites use together, two or three at a time. */
function Together() {
	const [id, setId] = useState("");
	const [all, setAll] = useState(false);
	const list = together(id);
	const shown = all ? list : list.slice(0, SOME);
	return (
		<section className="d:f fd:c g:5">
			<Title>Here&rsquo;s what popular sites use together</Title>
			<Select label="Used with" value={id} onChange={setId}>
				<option value="">Any technology</option>
				{TOGETHER.map((tech) => (
					<option key={tech.id} value={tech.id}>
						{tech.name}
					</option>
				))}
			</Select>
			<ul className="m:0 p:0 sst:none btw:1 btc:line">
				{shown.map(({ tools, count }) => (
					<li
						key={tools.map((tech) => tech.id).join()}
						className="d:f ai:c jc:sb g:4 py:3 bbw:1 bbc:line"
					>
						<span className="d:f fw:w ai:c g:2 min-w:0">
							{tools.map((tech, index) => (
								<span key={tech.id} className="d:if ai:c g:2 min-w:0">
									{index > 0 && <span className="c:hint">+</span>}
									<Name tech={tech} />
								</span>
							))}
						</span>
						<span className="fs:0 ta:r fs:sm">
							{sitesOf(count)}
							<span className="d:b fs:xs c:hint">
								{percent(count, tools[0].top)} of {tools[0].name}
							</span>
						</span>
					</li>
				))}
			</ul>
			{list.length > shown.length && (
				<More count={list.length} onClick={() => setAll(true)} />
			)}
			<Text>
				These are what a site is built on, such as Next.js or WordPress, and
				what goes with it. Each is on at least 20 sites, and shows up together
				at least twice as often as by chance. What always comes along, such as
				React with Next.js, is left out.
			</Text>
		</section>
	);
}

/** Where the numbers come from, and what they can't say. */
function Counted() {
	return (
		<section className="d:f fd:c g:4 max-w:160">
			<Title>How the sites were counted</Title>
			<Text>
				Prisharp visited the home pages of the top {number(crawl.sites.sites)}{" "}
				sites of the{" "}
				<a href={crawl.url} className={LINK}>
					Tranco list
				</a>
				, a public ranking, on {day(crawl.sites.to)}, and{" "}
				{number(crawl.sites.opened)} different sites showed theirs. Those are
				the popular ones. The smaller ones are {number(crawl.sample.sites)}{" "}
				drawn at random from places 100,001 to 1,000,000, visited on{" "}
				{day(crawl.sample.to)}, and {number(crawl.sample.opened)} showed their
				page.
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
