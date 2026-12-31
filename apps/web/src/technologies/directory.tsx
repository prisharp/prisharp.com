import {
	lazy,
	type MouseEvent,
	type ReactNode,
	Suspense,
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import { IconArrowLeft, IconSearch } from "@tabler/icons-react";
import { categoryCounts } from "virtual:catalog";
import { crawl, loadUsed, type Listed } from "virtual:catalog/pages";
import { More, useNarrow } from "@/components/compare";
import { Logo } from "@/components/logo";
import { LINK, TEXT, TITLE } from "@/components/section";
import { REPO } from "@/links";
import { slug } from "@/slug";
import { answerOf, CATEGORIES, type Category } from "./answer";
import { filterOf, type Filter } from "./filter";
import { Names } from "./names";
import { Ranks, type Used } from "./ranks";
import { Strip, StripTip } from "./strips/strip";
import { listOf, number, percent } from "./words";

// every technology, for the ones with no page of their own: it loads once
// something is searched for, or one of them is opened
const Rest = lazy(() => import("./rest"));

const REQUEST = `${REPO}/issues/new?template=technology.yml`;

const shareOf = (tech: Listed) => percent(tech.top, crawl.sites.opened);
const detected = new Map(categoryCounts);

const FOCUS = "br:sm fv:os:s fv:ow:1 fv:oo:2 fv:oc:focus/45";

/** How wide an element is, and again once the site's letters are here. */
function useWidth() {
	const box = useRef<HTMLDivElement>(null);
	const [width, setWidth] = useState(0);
	const [, setLetters] = useState(false);
	useLayoutEffect(() => {
		const element = box.current;
		if (!element) return;
		const measure = () => setWidth(element.clientWidth);
		measure();
		const watch = new ResizeObserver(measure);
		watch.observe(element);
		let current = true;
		void document.fonts
			.load('500 15px "Geist Variable"')
			.then(() => current && setLetters(true));
		return () => {
			current = false;
			watch.disconnect();
		};
	}, []);
	return [box, width] as const;
}

/** The answer to what was asked, in a sentence. */
function Answer({ tech, children }: { tech?: Listed; children: ReactNode }) {
	return (
		<h2 data-title data-answer className={TITLE}>
			{tech && (
				<Logo
					name={tech.icon ?? tech.id}
					label={tech.name}
					className="d:ib w:calc(.9em) h:calc(.9em) mr:2"
				/>
			)}
			{children}
		</h2>
	);
}

/** What popular sites use, by category, and the answer to what is asked. */
export function Directory() {
	const [filter, setFilter] = useState(() => filterOf(location.search));
	const narrow = useNarrow();
	const [box, width] = useWidth();
	const [used, setUsed] = useState<Used>();
	// one with no page of its own, by its id, which opens over the list
	const [open, setOpen] = useState(() =>
		new URLSearchParams(location.search).get("t"),
	);
	// how many more the search finds among those with no page, once they're here
	const [more, setMore] = useState<number>();
	// a category's technologies with no page, once they're asked for
	const [others, setOthers] = useState(false);
	const { query, category } = filter;
	const answer = answerOf(filter);
	const { tech, one, found, categories } = answer;
	const home = !query.trim() && !category;
	const missing = one ? (detected.get(one.name) ?? 0) - one.list.length : 0;
	const searching = !home && (!one || others || one.list.length === 0);
	const waiting = searching && more === undefined;
	const count = found.length + (tech ? 1 : 0) + (more ?? 0);

	const ask = (next: Filter) => {
		setFilter(next);
		setMore(undefined);
		setOthers(false);
	};
	/** Opens a category, or them all, as a page of its own. */
	const go = (next: string) => (event: MouseEvent) => {
		// a new tab or window opens it there
		if (event.metaKey || event.ctrlKey || event.shiftKey) return;
		event.preventDefault();
		history.pushState(null, "", next ? hrefOf(next) : location.pathname);
		ask({ query: "", category: next });
		scrollTo(0, 0);
	};

	// the way back goes to what was asked before
	useEffect(() => {
		const back = () => {
			ask(filterOf(location.search));
			setOpen(new URLSearchParams(location.search).get("t"));
		};
		addEventListener("popstate", back);
		return () => removeEventListener("popstate", back);
	}, []);

	// in the address, so an answer can be linked to
	useEffect(() => {
		const search = new URLSearchParams(location.search);
		search.delete("q");
		search.delete("category");
		if (query.trim()) search.set("q", query.trim());
		if (category) search.set("category", slug(category));
		search.delete("t");
		if (open) search.set("t", open);
		const text = search.toString();
		history.replaceState(
			history.state,
			"",
			`${location.pathname}${text && `?${text}`}${location.hash}`,
		);
	}, [query, category, open]);

	// who uses each, once there is a table to say it in
	useEffect(() => {
		if (home || used) return;
		let current = true;
		void loadUsed().then((all) => current && setUsed(all));
		return () => {
			current = false;
		};
	}, [home, used]);

	const strip = (list: Listed[], picked?: Listed) => (
		<Strip list={list} width={width} narrow={narrow} picked={picked} />
	);
	return (
		<section aria-label="Technologies">
			<label
				data-glass="field"
				className="d:f ai:c g:3 px:4 br:xxl c:hint fw:os:s fw:ow:2 fw:oc:rim @md:g:4 @md:px:5"
			>
				<IconSearch aria-hidden="true" size={20} className="fs:0 c:quiet" />
				<input
					type="text"
					inputMode="search"
					aria-label="Find a technology or a category"
					placeholder={
						narrow ? "Try Webflow or CMS" : "Try Webflow, CMS or cookie consent"
					}
					autoComplete="off"
					spellCheck={false}
					value={query || category}
					onChange={(event) =>
						ask({ query: event.currentTarget.value, category: "" })
					}
					className="fg:1 min-w:0 h:13 p:0 bw:0 bg:transparent ff:sans fs:lg fw:500 c:label os:none p::c:quiet @md:h:15"
				/>
				<span role="status" data-unseen className="p:a">
					{home || waiting
						? ""
						: tech
							? `${shareOf(tech)} of popular sites use ${tech.name}`
							: one
								? `${one.name}, ${one.list.length}`
								: `${count} found`}
				</span>
			</label>

			<div ref={box} className="pt:9 @md:pt:12">
				{home ? (
					<Home strip={strip} go={go} />
				) : (
					<>
						<a
							href={location.pathname}
							onClick={go("")}
							className={`d:if ai:c g:2 mb:7 c:hint td:none h:c:white ${FOCUS}`}
						>
							<IconArrowLeft aria-hidden="true" size={16} />
							All categories
						</a>
						{tech && (
							<Technology
								tech={tech}
								used={used}
								list={inCategory(tech.category)}
								strip={strip}
							/>
						)}
						{one && one.list.length > 0 && (
							<>
								<Answer tech={one.list[0]}>
									{one.list[0].name} is the most used, on {shareOf(one.list[0])}{" "}
									of popular sites.
								</Answer>
								<p className={`${TEXT} mt:3 mb:7`}>
									{one.name}
									{one.list.length > 1 && `, all ${one.list.length}`}
								</p>
								{one.list.length > 1 && strip(one.list)}
								<Ranks list={one.list} used={used} />
								{missing > 0 && !others && (
									<More onClick={() => setOthers(true)}>
										{missing} more on fewer sites
									</More>
								)}
							</>
						)}
						{categories.length > 0 && (
							<p className={`${TEXT} mb:7`}>
								{categories.length > 1 ? "Categories: " : "Category: "}
								{categories.map(({ name }, at) => (
									<span key={name}>
										{at > 0 && ", "}
										<a href={hrefOf(name)} onClick={go(name)} className={LINK}>
											{name}
										</a>
									</span>
								))}
							</p>
						)}
						{!tech && found.length > 0 && (
							<>
								<Answer>
									{found.length} with “{query.trim()}” in the name
								</Answer>
								<Ranks list={found} used={used} />
							</>
						)}
						{tech && found.length > 0 && (
							<>
								<h3 data-title="part" className={`${TITLE} mt:12 mb:5`}>
									Others with “{query.trim()}” in the name
								</h3>
								<Names list={found} />
							</>
						)}
					</>
				)}
				{(searching || open) && (
					<div className={searching && more ? "mt:8" : ""}>
						{searching && Boolean(more) && (
							<p className={`${TEXT} mb:4 fs:sm`}>
								On too few sites to have a page
							</p>
						)}
						<Suspense>
							<Rest
								filter={searching ? filter : undefined}
								open={open}
								onOpen={setOpen}
								onCount={setMore}
								narrow={narrow}
							/>
						</Suspense>
					</div>
				)}
				{searching && !waiting && count === 0 && categories.length === 0 && (
					<p className={TEXT}>
						Nothing here by that name. Prisharp may not detect it yet.{" "}
						<a href={REQUEST} className={LINK}>
							Request it
						</a>
						.
					</p>
				)}
			</div>
			<StripTip />
		</section>
	);
}

const hrefOf = (category: string) => `?category=${slug(category)}`;
const inCategory = (name: string) =>
	CATEGORIES.find((category) => category.name === name)?.list ?? [];

type Go = (category: string) => (event: MouseEvent) => void;
type Draw = (list: Listed[], picked?: Listed) => ReactNode;

/** Every category, each a strip; the ones with a single technology come last. */
function Home({ strip, go }: { strip: Draw; go: Go }) {
	const link = ({ name }: Category) => ({
		href: hrefOf(name),
		onClick: go(name),
	});
	return (
		<>
			{CATEGORIES.filter(({ list }) => list.length > 1).map((category) => (
				<section key={category.name} className="pb:9 @md:pb:12">
					<div className="d:f ai:b jc:sb g:4 mb:3">
						<h2 data-title="small" className="m:0 fw:500">
							<a
								{...link(category)}
								className={`c:label td:none h:td:u tuo:4 ${FOCUS}`}
							>
								{category.name}
							</a>
						</h2>
						<a
							{...link(category)}
							aria-label={`All ${category.list.length} of ${category.name}`}
							className={`fs:0 fs:sm c:quiet td:none h:c:white ${FOCUS}`}
						>
							All {category.list.length}
						</a>
					</div>
					{strip(category.list)}
				</section>
			))}
			<section>
				<h2 data-title="small" className="m:0 mb:5 fw:500">
					With only one
				</h2>
				<ul data-ones className="d:g cg:8 rg:6 m:0 p:0 sst:none">
					{CATEGORIES.filter(({ list }) => list.length === 1).map(
						({ name, list: [tech] }) => (
							<li key={name}>
								<p className="m:0 mb:1 fs:sm c:quiet">{name}</p>
								<Names list={[tech]} />
							</li>
						),
					)}
				</ul>
			</section>
		</>
	);
}

/** One technology: how many sites use it, and where it is among its others. */
function Technology({
	tech,
	used,
	list,
	strip,
}: {
	tech: Listed;
	used?: Used;
	list: Listed[];
	strip: Draw;
}) {
	const own = used?.[tech.id];
	return (
		<>
			<Answer tech={tech}>
				{shareOf(tech)} of popular sites use {tech.name}.
			</Answer>
			<p className={`${TEXT} mt:3`}>
				{number(tech.top)} of {number(crawl.sites.opened)} sites.
				{own?.place && ` Number ${own.place} in ${tech.category}.`}
				{own && own.sites.length > 0 && ` Used by ${listOf(own.sites)}.`}
			</p>
			<a href={tech.path} data-button="small quiet" className="mt:5">
				Everything about {tech.name}
			</a>
			{list.length > 1 && (
				<>
					<p className={`${TEXT} mt:10 mb:4`}>
						Next to the others in {tech.category}
					</p>
					{strip(list, tech)}
					<Ranks
						list={list.slice(0, Math.max(8, list.indexOf(tech) + 2))}
						used={used}
						picked={tech}
					/>
				</>
			)}
		</>
	);
}
