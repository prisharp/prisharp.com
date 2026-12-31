import type { ReactNode } from "react";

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
		<section className="d:f fd:c g:2 py:calc(1.125rem) bw:0 bbw:1 bs:s bbc:line lc:bbw:0 @md:fd:r @md:g:10 @md:py:6">
			<h2 className="m:0 fs:md fw:500 lh:5 @md:w:55 @md:min-w:55">{title}</h2>
			<div className="d:f fd:c ai:fs g:3 min-w:0 @md:fg:1">{children}</div>
		</section>
	);
}
