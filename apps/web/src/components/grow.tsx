import type { ReactNode } from "react";

/**
 * Says where a window grows out of, as it opens: put it on the window as its
 * `ref`, with what finds the element that opened it. One that covers its own button, as a
 * menu does, says so in the style sheet instead.
 */
export const growsFrom =
	(opener: () => HTMLElement | null) => (popup: HTMLElement | null) => {
		const from = popup && opener()?.getBoundingClientRect();
		if (!from) return;
		// its glass can sit inside a margin of the window's own
		const glass = popup.querySelector("[data-within]") ?? popup;
		const to = glass.getBoundingClientRect();
		const left = from.left - to.left;
		const top = from.top - to.top;
		const { style } = popup;
		style.setProperty("--from-top", `${top}px`);
		style.setProperty("--from-left", `${left}px`);
		// from the far edges, as the window's own size can still change
		style.setProperty("--from-right", `calc(100% - ${left + from.width}px)`);
		style.setProperty("--from-bottom", `calc(100% - ${top + from.height}px)`);
	};

/**
 * What a window with `data-grow` holds: the glass, which grows out of what
 * opened it and shrinks back into it, and what's on it, seen only where the
 * glass already is. Rows in a `data-rise` come up one after another.
 */
export const Grown = ({
	children,
	className = "",
}: {
	children: ReactNode;
	className?: string;
}) => (
	<>
		<div data-glass data-grown="" />
		<div data-within className={className}>
			{children}
		</div>
	</>
);
