import {
	lazy,
	StrictMode,
	useCallback,
	useContext,
	useEffect,
	useState,
	type ReactNode,
} from "react";
import { IconArrowRight, IconMenu2 } from "@tabler/icons-react";
import { SkeletonSuspense, SkulletProvider } from "skullet/react";
import { count } from "virtual:catalog";
import { Band } from "@/components/band";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import Drawer from "@/components/ui/drawer";
import { TooltipProvider } from "@/components/tooltip";
import { mount } from "@/mount";
import { DarkContext, useDark } from "@/theme";
import { Browsers } from "./browsers";
import { How } from "./how";
import { RECENT, useCategory } from "./category";
import { PAGE_ICONS } from "./icons";
import { CategoryIndex } from "./index-list";
import { DocLink, follow, GoContext, PAGES, type Page } from "./layout";
import { Names } from "./names";
import { Permissions } from "./permissions";
import { SKELETON } from "./skeleton";
import { TechnologiesShape } from "./shape";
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

/** A docs page's link, as the side menu and the phone's drawer both list it. */
function PageLink({
	page,
	current,
	className,
	onPick,
}: {
	page: (typeof PAGES)[number];
	current: Page;
	className: string;
	/** Called once it is followed in place, as the phone's drawer closes on it. */
	onPick?: () => void;
}) {
	const go = useContext(GoContext);
	const here = page.href === current;
	const Icon = PAGE_ICONS[page.href];
	return (
		<a
			href={page.href}
			onClick={follow((next) => {
				onPick?.();
				go(next);
			}, page.href)}
			onPointerEnter={page.href === TECHNOLOGIES ? load : undefined}
			aria-current={here ? "page" : undefined}
			className={`d:f ai:c g:2 fs:sm td:none ws:nw fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus ${className} ${
				here ? "c:accent fw:500" : "c:hint h:c:label"
			}`}
		>
			<Icon aria-hidden="true" className="fs:0 w:4 h:4" />
			{page.title}
			{page.href === TECHNOLOGIES && (
				// the catalog's own count, so it grows with it
				<Badge size="sm" shape="none">
					{count}
				</Badge>
			)}
		</a>
	);
}

/** The side menu, from the width that has room for it. */
function Menu({ current }: { current: Page }) {
	const category = useCategory();
	// the index can make the menu taller than a screen, so it scrolls with the page
	const indexed = current === TECHNOLOGIES;
	return (
		<nav
			aria-label="Docs"
			className="d:none fs:0 @md:d:b @md:w:67 @md:brw:1 @md:brc:line"
		>
			<ul
				className={`m:0 p:0 py:10 sst:none d:f fd:c ${indexed ? "" : "p:st t:0"}`}
			>
				{PAGES.map((page) => (
					<li key={page.href} className="fs:0">
						<PageLink page={page} current={current} className="py:2 px:8" />
						{page.href === TECHNOLOGIES && indexed && (
							<nav aria-label="Categories" className="pt:1 pb:3 pl:5 pr:3">
								<CategoryIndex current={category} />
							</nav>
						)}
					</li>
				))}
			</ul>
		</nav>
	);
}

/** The same pages on a phone, in a drawer from the right that the header opens. */
function PhoneMenu({
	current,
	container,
}: {
	current: Page;
	container: HTMLElement | null;
}) {
	const [open, setOpen] = useState(false);
	return (
		<Drawer
			container={container}
			render={
				<Button
					variant="secondary"
					size="sm"
					shape="none"
					aria-label="Open the docs menu"
				>
					<IconMenu2 aria-hidden="true" className="w:4 h:4" />
				</Button>
			}
			open={open}
			onOpenChange={setOpen}
			side="right"
			size="sm"
			shape="none"
			title="Docs"
			showClose
			bar="h:14 px:4"
			className="or:2 fs:0 w:8 px:0 @md:d:none"
		>
			<nav aria-label="Docs">
				<ul className="m:0 p:0 sst:none d:f fd:c">
					{PAGES.map((page) => (
						<li key={page.href}>
							<PageLink
								page={page}
								current={current}
								className="min-h:11"
								onPick={() => setOpen(false)}
							/>
						</li>
					))}
				</ul>
			</nav>
		</Drawer>
	);
}

function Docs() {
	const dark = useDark();
	// the drawer opens inside the docs, so it takes their font and colors
	const [root, setRoot] = useState<HTMLElement | null>(null);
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
			<DarkContext.Provider value={dark}>
				<div
					ref={setRoot}
					data-docs
					className="d:f fd:c min-h:dvh bg:paper c:label ff:mono fs:md s::bg:accent/25 s::c:label"
				>
					<Band>
						<Header menu={<PhoneMenu current={current} container={root} />} />
					</Band>
					<main className="d:f fd:c fg:1">
						<Band grow className="d:f fd:c @md:fd:r">
							<Menu current={current} />
							<article className="d:f fd:c g:8 fg:1 min-w:0 py:8 px:4 @md:py:12 @md:px:8">
								<header className="d:f fd:c g:3 max-w:160">
									<h1 className="m:0 ff:sans fw:400 fs:4xl @md:fs:5xl lh:1">
										{heading}
									</h1>
									<p className="m:0 fs:md c:hint lh:5">{lead}</p>
								</header>
								{/* while the list loads, a skeleton of it in its place */}
								<SkeletonSuspense
									id="technologies"
									label="Loading technologies"
									skeleton={<TechnologiesShape category={category} />}
								>
									{VIEWS[current].view()}
								</SkeletonSuspense>
								{next && (
									<DocLink
										page={next.href}
										className="as:fs d:if ai:c g:1 fs:sm c:hint td:none h:c:accent fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus"
									>
										<span>
											Next: <span className="c:label">{next.title}</span>
										</span>
										<IconArrowRight aria-hidden="true" className="w:4 h:4" />
									</DocLink>
								)}
							</article>
						</Band>
					</main>
					<Band last>
						<Footer />
					</Band>
				</div>
			</DarkContext.Provider>
		</GoContext.Provider>
	);
}

export const page = mount(
	<StrictMode>
		<SkulletProvider mode="system" theme={SKELETON}>
			<TooltipProvider>
				<Docs />
			</TooltipProvider>
		</SkulletProvider>
	</StrictMode>,
);
