import type { ReactNode } from "react";
import { Reveal } from "./reveal";

/** The page's column. */
export const COLUMN = "w:100% max-w:296 mx:auto px:5 @md:px:8";
/** Text in the page's gray, with what matters in it in white. */
export const TEXT = "m:0 c:hint tw:p";
export const STRONG = "fw:500 c:label";
export const TITLE = "m:0 fw:500 lh:1 tw:b";
/** A link in the text. */
export const LINK =
	"fw:500 c:label td:u tuo:4 tdc:rim h:tdc:label br:sm fv:os:s fv:ow:1 fv:oo:2 fv:oc:focus/80";

/** A part's heading on the home page, with a sentence at its other end. */
export function Title({ title, text }: { title: ReactNode; text: ReactNode }) {
	return (
		<Reveal className="d:f fd:c g:4 mb:8 @md:fd:r @md:ai:fe @md:jc:sb @md:g:12 @md:mb:13">
			<h2 data-title className={TITLE}>
				{title}
			</h2>
			<p className={`${TEXT} max-w:92 @md:pb:1`}>{text}</p>
		</Reveal>
	);
}

/** A page's own heading, with a sentence under it. */
export function Opening({
	title,
	children,
}: {
	title: ReactNode;
	children: ReactNode;
}) {
	return (
		<header className="mb:6 @md:mb:9">
			<h1 data-title="page" className={TITLE}>
				{title}
			</h1>
			<p className={`${TEXT} max-w:150 mt:3 @md:mt:4 @md:fs:lg`}>{children}</p>
		</header>
	);
}

/** A part of a page, with room over it. */
export const PART = "pt:16 @md:pt:22";

export function Heading({ children }: { children: ReactNode }) {
	return (
		<h2 data-title="part" className={TITLE}>
			{children}
		</h2>
	);
}
