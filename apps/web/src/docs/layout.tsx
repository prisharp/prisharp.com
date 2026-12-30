import {
	createContext,
	useContext,
	type MouseEvent,
	type ReactNode,
} from "react";

/** The docs' pages, in the order the side menu lists them. */
export const PAGES = [
	{ href: "/docs/", title: "How it works" },
	{ href: "/docs/browsers/", title: "Browsers" },
	{ href: "/docs/technologies/", title: "Technologies" },
	{ href: "/docs/permissions/", title: "Permissions" },
] as const;

export type Page = (typeof PAGES)[number]["href"];

/** A word as code: a global, a header, a permission. */
export function Code({ children }: { children: ReactNode }) {
	return (
		<code className="ff:mono fs:calc(.94em) fw:500 c:label ow:bw">
			{children}
		</code>
	);
}

/** A paragraph in the page's gray. */
export function Text({ children }: { children: ReactNode }) {
	return <p className="m:0 max-w:160 c:hint tw:p">{children}</p>;
}

/** A part of a text page: what it's about, and the text beside it. */
export function Part({
	title,
	children,
}: {
	title: ReactNode;
	children: ReactNode;
}) {
	return (
		<section data-part-of-text>
			<h2 className="m:0 fs:md fw:500 lh:5">{title}</h2>
			<div className="d:f fd:c ai:fs g:3 min-w:0">{children}</div>
		</section>
	);
}

/**
 * Follows a link to another docs page without loading it again, unless the
 * person asked for a new tab or window.
 */
export const follow =
	(go: (page: Page) => void, page: Page) => (event: MouseEvent) => {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
			return;
		}
		if (event.button !== 0) return;
		event.preventDefault();
		go(page);
	};

/** Goes to another docs page in place. */
export const GoContext = createContext<(page: Page) => void>(() => {});

/** A link to another docs page, followed in place. */
export function DocLink({
	page,
	className,
	children,
}: {
	page: Page;
	className: string;
	children: ReactNode;
}) {
	const go = useContext(GoContext);
	return (
		<a href={page} onClick={follow(go, page)} className={className}>
			{children}
		</a>
	);
}
