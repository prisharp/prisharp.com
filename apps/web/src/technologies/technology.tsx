import { useMemo } from "react";
import { IconArrowUpRight } from "@tabler/icons-react";
import {
	crawl,
	pages,
	type Counted,
	type Detail,
	type Listed,
} from "virtual:catalog/pages";
import { NOTE } from "@/components/compare";
import { Ending } from "@/components/ending";
import { Graph, type Line } from "@/components/graph/graph";
import { Logo } from "@/components/logo";
import { Heading, LINK, PART, TEXT, TITLE } from "@/components/section";
import { slug } from "@/slug";
import { Traces } from "./evidence";
import { INDEX } from "./head";
import { Names } from "./names";
import { Prism } from "./prism/prism";
import { reportOf } from "./report";
import { day, listOf, number, percent, share } from "./words";

const byId = new Map(pages.map((tech) => [tech.id, tech]));
const listed = (id: string) => byId.get(id) as Listed;

/** How many others of its category the page names, and of its sites. */
const MORE = 14;
const SITES = 8;

const inCategory = (category: string) =>
	pages.filter((tech) => tech.category === category);

/** What it is, over the prism whose light has its color. */
function Hero({ tech, detail }: { tech: Listed; detail: Detail }) {
	const site = new URL(detail.website).hostname.replace(/^www\./, "");
	return (
		<Prism color={tech.color} traces={detail.evidence.map(({ text }) => text)}>
			<div data-over className="p:a i:0 d:f fd:c pt:5 px:5">
				<div className="min-w:0">
					<div className="d:f ai:c g:4 @md:g:5">
						<Logo
							name={tech.icon ?? tech.id}
							label={tech.name}
							className="w:9 h:9 @md:w:14 @md:h:14"
						/>
						<h1
							data-title={tech.name.length > 11 ? "part" : "page"}
							className={`${TITLE} min-w:0 ow:bw`}
						>
							{tech.name}
						</h1>
					</div>
					<a
						href={`${INDEX}?category=${slug(tech.category)}`}
						className="d:ib mt:2 c:soft td:none h:c:white br:sm fv:os:s fv:ow:1 fv:oo:2 fv:oc:focus/45 @md:mt:3 @md:fs:lg"
					>
						{tech.category}
					</a>
				</div>
				<div className="d:f fd:c fg:1 ai:fs min-w:0 @md:d:b">
					<p className="lc:6 m:0 mt:3 fs:calc(0.9375rem) lh:5 c:soft tw:p @md:d:b @md:o:v @md:mt:0 @md:fs:md">
						{detail.about}
					</p>
					<Ending tech={detail} className="mt:3" />
					<a
						href={detail.website}
						target="_blank"
						rel="noreferrer"
						data-button="quiet"
						className="mt:auto mb:5 @md:mt:5 @md:mb:0"
					>
						{site}
						<IconArrowUpRight aria-hidden="true" size={16} />
					</a>
				</div>
			</div>
		</Prism>
	);
}

const ROW = "d:f ai:c g:3 py:3 btw:1 btc:line c:soft td:none min-w:0 ow:a";

function Column({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section className="min-w:0">
			<h2 data-title="small" className="m:0 pb:3 fw:500">
				{title}
			</h2>
			<ul className="m:0 p:0 sst:none">{children}</ul>
		</section>
	);
}

const Share = ({ children }: { children: string }) => (
	<b className="ml:auto fw:500 c:hint fvn:tn">{children}</b>
);

export function Technology({
	tech,
	detail,
	page,
}: {
	tech: Listed;
	detail: Detail;
	page: Counted;
}) {
	const { name, category } = tech;
	const lines = useMemo<Line[]>(
		() =>
			page.lines.map(({ id, values }) => {
				const line = listed(id);
				return { ...line, icon: line.icon ?? id, values };
			}),
		[page],
	);
	const same = inCategory(category);
	// a small category shows the most used of all instead
	const own = same.length > 3;
	const others = (own ? same : pages)
		.filter((other) => other !== tech)
		.slice(0, MORE);
	const { evidence, implies } = detail;
	return (
		<>
			<Hero tech={tech} detail={detail} />

			<section className={PART}>
				<Heading>
					{share(page.count, page.total)} of popular sites use {name}
				</Heading>
				<p className={`${TEXT} mt:2 mb:6`}>
					{number(page.count)} of {number(page.total)} sites.
					{page.place && ` Number ${page.place} in ${category}.`}
				</p>
				<Graph lines={lines} lit={1} />
				<p className={`${TEXT} pt:3 fs:sm`}>{NOTE}</p>
			</section>

			<section className={PART}>
				<Heading>What gives {name} away</Heading>
				<p className={`${TEXT} mt:2 mb:6`}>
					{evidence.length === 1
						? "Prisharp looks for this when a page loads."
						: evidence.some(({ weak }) => weak)
							? "One is enough, unless it says it needs a second."
							: "One of these is enough."}
					{implies.length > 0 &&
						` ${listOf(implies)} ${implies.length > 1 ? "come" : "comes"} with it.`}
				</p>
				<Traces list={evidence} />
			</section>

			<div className={`${PART} d:g gtc:1 g:11 @md:gtc:3 @md:g:14`}>
				{page.also.length > 0 && (
					<Column title="Often used with">
						{page.also.slice(0, SITES).map(({ id, count }) => {
							const other = listed(id);
							return (
								<li key={id}>
									<a
										href={other.path}
										className={`${ROW} h:c:white fv:os:s fv:ow:1 fv:oo:-1 fv:oc:focus/15 fv:bs-o:halo-in`}
									>
										<Logo
											name={other.icon ?? id}
											label={other.name}
											lazy
											className="w:5 h:5"
										/>
										<span className="min-w:0">{other.name}</span>
										<Share>{percent(count, page.count)}</Share>
									</a>
								</li>
							);
						})}
					</Column>
				)}
				{page.endings.length > 0 && (
					<Column title="By domain ending">
						{page.endings
							.toSorted((a, b) => b.on / b.sites - a.on / a.sites)
							.slice(0, SITES)
							.map(({ end, on, sites }) => (
								<li key={end} className={ROW}>
									.{end}
									<Share>{percent(on, sites)}</Share>
								</li>
							))}
					</Column>
				)}
				{page.sites.length > 0 && (
					<Column title="Sites that use it">
						{page.sites.slice(0, SITES).map((site) => (
							<li key={site} className={ROW}>
								{site}
							</li>
						))}
					</Column>
				)}
			</div>

			<section className={PART}>
				<Heading>
					{own ? `More from ${category}` : "Other technologies"}
				</Heading>
				<div className="mt:6">
					<Names list={others} />
				</div>
				<a href={INDEX} data-button="small quiet" className="mt:7">
					All {pages.length} technologies
				</a>
			</section>

			<p className={`${TEXT} max-w:180 mt:16 fs:sm`}>
				Updated {day(crawl.sites.to)}. From the home pages of{" "}
				{number(page.total)} sites that showed theirs, of{" "}
				{number(crawl.sites.sites)} visited from the top 10,000 of the{" "}
				<a href={crawl.url} className={LINK}>
					Tranco list
				</a>
				, a public ranking. Addresses that lead to the same site count once.{" "}
				<a href={reportOf(name)} className={LINK}>
					Something wrong?
				</a>
			</p>
		</>
	);
}
