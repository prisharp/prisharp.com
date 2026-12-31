import { type ReactNode, useSyncExternalStore } from "react";
import { WIDE } from "@/math";
import type { Line } from "./graph/graph";
import { Graph } from "./graph/graph";

const QUERY = `(min-width: ${WIDE / 16}rem)`;

/** Whether the screen is narrower than the computer's layout. */
export const useNarrow = () =>
	useSyncExternalStore(
		(changed) => {
			const media = matchMedia(QUERY);
			media.addEventListener("change", changed);
			return () => media.removeEventListener("change", changed);
		},
		() => !matchMedia(QUERY).matches,
		() => false,
	);

/** How many rows a phone shows of a list, before it's asked for all. */
export const SOME = 12;

/** What the graph's lines are, under it. */
export const NOTE =
	"Share of sites that use each one. Each point covers 1,000 places on the popularity list.";

/** The graph, and beside it a list to pick its lines from. */
export function Compare({
	lines,
	note = NOTE,
	children,
}: {
	lines: Line[];
	note?: ReactNode;
	children: ReactNode;
}) {
	return (
		<div className="d:f fd:c g:8 @lg:fd:r">
			<div className="d:f fd:c min-w:0 @lg:fg:1">
				<Graph lines={lines} className="h:83 @md:h:110 @lg:h:auto @lg:fg:1" />
				<p className="m:0 pt:3 fs:sm c:hint tw:p">{note}</p>
			</div>
			<div
				data-thin
				className="@md:h:115 @md:oy:auto @md:pr:1 @lg:w:98 @lg:min-w:98 @lg:h:140"
			>
				{children}
			</div>
		</div>
	);
}

/** The rest of a list, a press away. */
export function More({
	children,
	onClick,
}: {
	children: ReactNode;
	onClick: () => void;
}) {
	return (
		<button
			type="button"
			data-button="small quiet"
			className="mt:4"
			onClick={onClick}
		>
			{children}
		</button>
	);
}
