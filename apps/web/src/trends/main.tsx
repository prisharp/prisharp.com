import { StrictMode, useMemo, useRef, useState } from "react";
import { Button as Press } from "@base-ui/react/button";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { IconArrowUpRight } from "@tabler/icons-react";
import {
	changed,
	crawl,
	logos,
	stackCount,
	stacks,
	type Trend,
} from "virtual:catalog/trends";
import { Compare, More, SOME, useNarrow } from "@/components/compare";
import { Kbd } from "@/components/kbd";
import { Logo } from "@/components/logo";
import { Inner } from "@/components/page";
import {
	Heading,
	LINK,
	Opening,
	PART,
	STRONG,
	TEXT,
} from "@/components/section";
import Select from "@/components/ui/select";
import { mount } from "@/mount";
import { Row, ROW } from "@/stacks/row";
import { day, monthOf, number, share } from "@/technologies/words";
import { type Changes, LEAST, type Move } from "./changes";
import { Towers } from "./towers/towers";
import {
	between,
	byId,
	CATEGORIES,
	inOrder,
	ranked,
	SHARES,
	type Sites,
	startOf,
	toggled,
} from "./trends";
import "../styles.css";

/** The month of the visits, as "December 2026". */
const MONTH = monthOf(crawl.sites.to.slice(0, 7));

const NAMES: Record<Sites, string> = {
	popular: "Popular",
	smaller: "Smaller",
};
const LISTS = Object.keys(NAMES) as Sites[];

/** The most used of a category, as a skyline. */
function Skyline({
	sites,
	category,
	onSites,
	onCategory,
}: {
	sites: Sites;
	category: string;
	onSites: (sites: Sites) => void;
	onCategory: (category: string) => void;
}) {
	const narrow = useNarrow();
	const list = useMemo(
		() =>
			ranked(sites, category)
				.map((tech) => ({ tech, share: 100 * SHARES[sites](tech) }))
				.filter(({ share }) => share > 0)
				.slice(0, narrow ? 6 : 12),
		[sites, category, narrow],
	);
	return (
		<section aria-label="The most used">
			<div className="d:f ai:c jc:sb g:4 pb:4">
				<ToggleGroup
					aria-label="Sites"
					value={[sites]}
					onValueChange={([next]) => next && onSites(next as Sites)}
					className="d:f g:4 @md:g:5"
				>
					{LISTS.map((one) => (
						<Toggle
							key={one}
							value={one}
							className={({ pressed }) =>
								`px:0 py:2 bw:0 br:md bg:transparent ff:sans fs:md fw:500 ws:nw c:p h:c:white fv:os:s fv:ow:1 fv:oo:2 fv:oc:focus/45 @md:fs:lg ${pressed ? "c:white" : "c:quiet"}`
							}
						>
							{NAMES[one]}
							<span className="d:none @sm:d:i"> sites</span>
						</Toggle>
					))}
				</ToggleGroup>
				<Select
					label="Category"
					options={[
						{ value: "", label: "All categories" },
						...CATEGORIES.map((name) => ({ value: name, label: name })),
					]}
					value={category}
					onChange={onCategory}
					className="max-w:44 @md:max-w:100%"
				/>
			</div>
			<Towers list={list} />
		</section>
	);
}

/** Every technology on enough sites, to pick the graph's lines from. */
function Table({
	category,
	picked,
	onPick,
}: {
	category: string;
	picked: Trend[];
	onPick: (list: Trend[]) => void;
}) {
	const [order, setOrder] = useState<Sites>("popular");
	const [all, setAll] = useState(false);
	const narrow = useNarrow();
	const list = ranked(order, category);
	// the last one picked by itself, where Shift starts from
	const last = useRef<Trend>(null);
	const pick = (tech: Trend, run: boolean) => {
		if (run && last.current) {
			onPick(between(list, last.current, tech));
			return;
		}
		last.current = tech;
		onPick(toggled(picked, tech));
	};
	const shown = all || !narrow ? list : list.slice(0, SOME);
	return (
		<>
			<table data-rows>
				<thead>
					<tr>
						<th scope="col">Technology</th>
						{LISTS.map((one) => (
							<th
								key={one}
								scope="col"
								aria-sort={order === one ? "descending" : undefined}
							>
								<Press
									onClick={() => setOrder(one)}
									className={`p:0 bw:0 br:md bg:transparent ff:sans fs:sm c:p h:c:white fv:os:s fv:ow:1 fv:oo:2 fv:oc:focus/45 ${order === one ? "c:white" : "c:quiet"}`}
								>
									{NAMES[one]}
								</Press>
							</th>
						))}
						<th>
							<span data-unseen className="p:a">
								Its page
							</span>
						</th>
					</tr>
				</thead>
				<tbody data-fuse>
					{shown.map((tech) => {
						const on = picked.includes(tech);
						const name = (
							<>
								<Logo
									name={tech.icon}
									label={tech.name}
									lazy
									className="w:5 h:5"
								/>
								<span className="min-w:0 ow:bw">{tech.name}</span>
							</>
						);
						return (
							<tr key={tech.id} data-lit data-on={on ? "" : undefined}>
								<th scope="row">
									{tech.values.length > 0 ? (
										<Toggle
											pressed={on}
											onPressedChange={(_, { event }) =>
												pick(
													tech,
													"shiftKey" in event && event.shiftKey === true,
												)
											}
											// Shift would select the text between them too
											onMouseDown={(event) => {
												if (event.shiftKey) event.preventDefault();
											}}
											data-pick
										>
											{name}
										</Toggle>
									) : (
										// on too few popular sites to draw
										<span data-pick>{name}</span>
									)}
								</th>
								<td>{share(tech.top, crawl.sites.opened)}</td>
								<td>{share(tech.small, crawl.sample.opened)}</td>
								<td>
									<a href={tech.path} aria-label={`Open ${tech.name}`}>
										<IconArrowUpRight aria-hidden="true" size={16} />
									</a>
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
			{shown.length < list.length && (
				<More onClick={() => setAll(true)}>Show all {list.length}</More>
			)}
		</>
	);
}

/** Technologies on more sites than the month before, or on fewer. */
function Moves({ title, list }: { title: string; list: Move[] }) {
	return (
		<section className="min-w:0">
			<h3 data-title="small" className="m:0 pb:3 fw:500">
				{title}
			</h3>
			{list.length === 0 ? (
				<p className={TEXT}>None.</p>
			) : (
				<ul data-stacks className="m:0 p:0 sst:none">
					{list.map(({ id, before, after }) => {
						const tech = byId.get(id) as Trend;
						return (
							<li key={id} data-lit>
								<a href={tech.path} className={ROW}>
									<Logo
										name={tech.icon}
										label={tech.name}
										lazy
										className="w:5 h:5"
									/>
									<span className="fg:1 min-w:0 fw:500 ow:bw">{tech.name}</span>
									<span className="fs:0 ta:r fvn:tn c:label">
										{after > before ? "+" : "−"}
										{number(Math.abs(after - before))}
										<span className="d:b fs:sm c:hint">
											{number(before)} to {number(after)}
										</span>
									</span>
								</a>
							</li>
						);
					})}
				</ul>
			)}
		</section>
	);
}

/** What moved since the month before, on the sites seen in both. */
function Changed({ from, to, sites, up, down }: Changes) {
	return (
		<section className={PART}>
			<Heading>What changed since {monthOf(from)}</Heading>
			<p className={`${TEXT} mt:2 mb:6`}>
				On the {number(sites)} popular sites that showed their page in both{" "}
				{monthOf(from)} and {monthOf(to)}.
			</p>
			<div className="d:g gtc:1 g:11 @md:gtc:2 @md:g:14">
				<Moves title="On more sites" list={up} />
				<Moves title="On fewer sites" list={down} />
			</div>
		</section>
	);
}

/** Where the numbers come from, and what they can't say. */
function Counted() {
	return (
		<section className={PART}>
			<Heading>How the sites were counted</Heading>
			<div className="d:g g:4 mt:5 @md:gtc:2 @md:g:12">
				<p className={TEXT}>
					Prisharp visited the home pages of {number(crawl.sites.sites)} of the
					top 10,000 sites of the{" "}
					<a href={crawl.url} className={LINK}>
						Tranco list
					</a>
					, a public ranking, on {day(crawl.sites.to)}, and{" "}
					<b className={STRONG}>{number(crawl.sites.opened)} different sites</b>{" "}
					showed theirs. Those are the popular ones. The smaller ones are{" "}
					{number(crawl.sample.sites)} drawn at random from places 100,001 to
					1,000,000, visited on {day(crawl.sample.to)}, and{" "}
					<b className={STRONG}>{number(crawl.sample.opened)}</b> showed their
					page, so a few sites more or less can move their share. Adult,
					betting, piracy and scam sites are left out.
				</p>
				<p className={TEXT}>
					Only technologies on at least 1 in 100 of the popular sites or of the
					smaller ones are here. The real numbers are higher. Only home pages
					were read, sites that answered with an error or blocked the visit are
					left out, and a tool that runs only on the server leaves nothing to
					see. None of this comes from people who use the extension.{" "}
					{changed
						? `What changed is counted only on sites that showed their page in both months, from what the page itself says, so its numbers can be lower than the ones above. A change of fewer than ${LEAST} sites is not listed.`
						: `${MONTH} is the first month counted. Once the same sites are visited again, this page will show what changed.`}
				</p>
			</div>
		</section>
	);
}

function Trends() {
	const [sites, setSites] = useState<Sites>("popular");
	const [category, setCategory] = useState("");
	const [picked, setPicked] = useState(() => startOf(""));
	const lines = useMemo(() => inOrder(picked), [picked]);
	return (
		<Inner logos={logos}>
			<Opening title="What websites are built with">
				In {MONTH}, Prisharp visited {number(crawl.sites.opened)} popular sites
				and {number(crawl.sample.opened)} smaller ones, counting what each one
				used.
			</Opening>
			<Skyline
				sites={sites}
				category={category}
				onSites={setSites}
				onCategory={(next) => {
					setCategory(next);
					const start = startOf(next);
					if (start.length > 0) setPicked(start);
				}}
			/>
			{changed && <Changed {...changed} />}
			<section className={PART}>
				<div className="mb:5 @md:mb:6">
					<Heading>From the most popular sites to the least</Heading>
					<p className={`${TEXT} mt:2`}>
						Pick up to six technologies to compare them.
						<span className="@pc:d:none">
							{" "}
							Hold <Kbd>Shift</Kbd> to pick all between two.
						</span>
					</p>
				</div>
				<Compare lines={lines}>
					<Table
						key={category}
						category={category}
						picked={picked}
						onPick={setPicked}
					/>
				</Compare>
			</section>
			<section className={PART}>
				<div className="d:f ai:c jc:sb g:4 mb:4">
					<Heading>Popular stacks</Heading>
					<a href="/stacks/" data-button="small quiet">
						All {stackCount} stacks
					</a>
				</div>
				<ul data-stacks className="m:0 p:0 sst:none">
					{stacks.map(({ ids, count }) => {
						const tools = ids.map((id) => byId.get(id) as Trend);
						return (
							<li key={ids.join()} data-lit>
								<a href={`/stacks/#${ids.join("+")}`} className={ROW}>
									<Row tools={tools} count={count} />
								</a>
							</li>
						);
					})}
				</ul>
			</section>
			<Counted />
		</Inner>
	);
}

export const page = mount(
	<StrictMode>
		<Trends />
	</StrictMode>,
);
