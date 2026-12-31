import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Header } from "./header";
import { LogosContext } from "./logo";
import { COLUMN } from "./section";

/** What every page has around it: the header, the footer and the dark page. */
export function Page({
	children,
	className = "",
	footer = true,
	framed = false,
}: {
	children: ReactNode;
	className?: string;
	/** Off for a page that fits the screen, with nothing to scroll to. */
	footer?: boolean;
	/** In a rounded frame that stays as it scrolls, except on a phone. */
	framed?: boolean;
}) {
	return (
		<div
			data-page
			data-framed={framed ? "" : undefined}
			className="d:f fd:c min-h:dvh bg:paper c:label ff:sans fs:md lh:5 s::bg:accent/25 s::c:label"
		>
			<Header />
			<main className={`fg:1 ${className}`}>{children}</main>
			{footer && <Footer />}
		</div>
	);
}

/** A page of one column under the header, with the logos it draws. */
export function Inner({
	logos,
	close = false,
	children,
}: {
	logos?: Record<string, string>;
	/** It starts right under the header, as a picture does. */
	close?: boolean;
	children: ReactNode;
}) {
	const page = (
		<Page
			className={`${COLUMN} pb:20 @md:pb:30 ${close ? "pt:17 @md:pt:20" : "pt:23 @md:pt:31"}`}
		>
			{children}
		</Page>
	);
	return logos ? <LogosContext value={logos}>{page}</LogosContext> : page;
}
