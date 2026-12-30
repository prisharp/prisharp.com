import {
	lazy,
	StrictMode,
	Suspense,
	useCallback,
	useContext,
	useEffect,
	useRef,
	useState,
	type ReactNode,
} from "react";
import { IconArrowRight } from "@tabler/icons-react";
import { SkulletProvider } from "skullet/react";
import { count } from "virtual:catalog";
import { Inner } from "@/components/page";
import { TEXT, TITLE } from "@/components/section";
import { TooltipProvider } from "@/components/tooltip";
import { mount } from "@/mount";
import { Browsers } from "./browsers";
import { How } from "./how";
import { RECENT, useCategory } from "./category";
import { CategoryIndex } from "./index-list";
import { DocLink, follow, GoContext, PAGES, type Page } from "./layout";
import { Names } from "./names";
import { Permissions } from "./permissions";
import { SKELETON } from "./skeleton";
import "../styles.css";

// the list carries every technology and logo, so it loads on its own, and
// early, once the page in front of it is drawn
const load = () => import("./technologies");
const Technologies = lazy(() =>
	load().then((module) => ({ default: module.Technologies })),
);

const VIEWS: Record<Page, { lead: string; view: () => ReactNode }> = {
	"/docs/": {
		lead: "Prisharp reads the traces a site leaves in your browser and shows you each one.",
		view: () => <How />,
	},
	"/docs/browsers/": {
		lead: "Chrome and the browsers built on it, and Firefox, on a computer.",
		view: () => <Browsers />,
	},
	"/docs/technologies/": {
		lead: "Everything Prisharp detects. Pick one to see the evidence it looks for.",
		// the HTML the build writes names every technology, since the list itself
		// only shows one category at a time
		view: () => (import.meta.env.SSR ? <Names /> : <Technologies />),
	},
	"/docs/permissions/": {
		lead: "What Prisharp asks your browser for, and why.",
		view: () => <Permissions />,
	},
};

const pageOf = (path: string): Page =>
	PAGES.find((page) => page.href === path || `${page.href}index.html` === path)
		?.href ?? "/docs/";

const TECHNOLOGIES: Page = "/docs/technologies/";

/** The docs' pages: at the side, or in a row over the page on a phone. */
function Menu({ current }: { current: Page }) {
	const go = useContext(GoContext);
	const category = useCategory();
	// the row on a phone scrolls to the page it's on
	const row = useRef<HTMLElement>(null);
	useEffect(() => {
		const link = row.current?.querySelector<HTMLElement>("[aria-current=page]");
		if (row.current && link) {
			const spare = row.current.clientWidth - link.offsetWidth;
			row.current.scrollLeft = link.offsetLeft - spare / 2;
		}
	}, [current]);
	return (
		<nav
			ref={row}
			aria-label="Docs"
			data-docs-menu={current === TECHNOLOGIES ? "long" : ""}
		>
			<ul className="d:f m:0 p:0 sst:none @md:fd:c">
				{PAGES.map((page) => {
					const here = page.href === current;
					return (
						<li key={page.href} className="fs:0">
							<a
								href={page.href}
								onClick={follow(go, page.href)}
								onPointerEnter={page.href === TECHNOLOGIES ? load : undefined}
								aria-current={here ? "page" : undefined}
								className={`d:f ai:c jc:sb g:3 py:2 px:3 br:xl fw:500 td:none ws:nw tp:c tdu:150 h:c:white fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus @md:px:4 ${here ? "bg:raised c:white" : "c:hint"}`}
							>
								{page.title}
								{page.href === TECHNOLOGIES && (
									// the catalog's own count, so it grows with it
									<span className="d:none fs:sm fw:400 c:quiet fvn:tn @md:d:i">
										{count.toLocaleString("en")}
									</span>
								)}
							</a>
							{page.href === TECHNOLOGIES && here && (
								<nav
									aria-label="Categories"
									className="d:none pt:2 pb:3 pl:1 @md:d:b"
								>
									<CategoryIndex current={category} />
								</nav>
							)}
						</li>
					);
				})}
			</ul>
		</nav>
	);
}

function Docs() {
	const [current, setCurrent] = useState(() => pageOf(location.pathname));
	const index = PAGES.findIndex((page) => page.href === current);
	const { title } = PAGES[index];
	const next = PAGES[index + 1];
	// the technologies page is headed by the category it shows
	const category = useCategory();
	const heading =
		current === TECHNOLOGIES && !import.meta.env.SSR ? category : title;
	const lead =
		heading === RECENT
			? "In the dev build, and in the stores with the next release. Pick one to see the evidence it looks for."
			: VIEWS[current].lead;

	const go = useCallback((page: Page) => {
		if (page !== pageOf(location.pathname)) history.pushState(null, "", page);
		setCurrent(page);
		scrollTo({ top: 0 });
	}, []);

	useEffect(() => {
		const back = () => setCurrent(pageOf(location.pathname));
		addEventListener("popstate", back);
		return () => removeEventListener("popstate", back);
	}, []);

	useEffect(() => {
		document.title =
			heading === title
				? `${title} · Prisharp`
				: `${heading} · ${title} · Prisharp`;
	}, [heading, title]);

	useEffect(() => {
		const early = () => void load();
		if ("requestIdleCallback" in window) requestIdleCallback(early);
		else setTimeout(early, 500);
	}, []);

	return (
		<GoContext.Provider value={go}>
			<Inner>
				<div data-docs>
					<Menu current={current} />
					<article className="min-w:0">
						<header className="mb:7 @md:mb:9">
							<h1 data-title="page" className={TITLE}>
								{heading}
							</h1>
							<p className={`${TEXT} max-w:140 mt:3 @md:fs:lg`}>{lead}</p>
						</header>
						<Suspense fallback={<p className={TEXT}>Loading technologies…</p>}>
							{VIEWS[current].view()}
						</Suspense>
						{next && (
							<DocLink
								page={next.href}
								className="d:if ai:c g:2 mt:8 fw:500 c:soft td:none h:c:white fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus"
							>
								Next: {next.title}
								<IconArrowRight aria-hidden="true" size={16} />
							</DocLink>
						)}
					</article>
				</div>
			</Inner>
		</GoContext.Provider>
	);
}

export const page = mount(
	<StrictMode>
		<SkulletProvider mode="dark" theme={SKELETON}>
			<TooltipProvider>
				<Docs />
			</TooltipProvider>
		</SkulletProvider>
	</StrictMode>,
);
