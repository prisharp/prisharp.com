/**
 * What changed between the last two months. `pnpm crawl --report`, in
 * apps/workbench, counts it on the sites that showed their page in both and
 * writes it to crawl/changes.json, once two months are finished.
 */

/** How many sites showed each technology in the earlier month and the later. */
type Counts = {
	sites: number;
	counts: Record<string, [before: number, after: number]>;
};
/** crawl/changes.json: each month against the one before, oldest first. */
export type Compared = {
	from: string;
	to: string;
	sites: Counts;
	sample: Counts;
}[];

export type Move = { id: string; before: number; after: number };
export type Changes = {
	/** The two months, as 2026-12. */
	from: string;
	to: string;
	/** How many popular sites were seen in both. */
	sites: number;
	/** The ones on more sites than before, and on fewer, the biggest change first. */
	up: Move[];
	down: Move[];
};

/** How many of each the page lists. */
const SHOWN = 8;
/** A change of fewer sites than this is not listed. */
export const LEAST = 3;

/** The comparison with the newest month, if there is one. */
export const latest = (compared: Compared, newest: string) =>
	compared.find(({ to }) => to === newest);

/** Which of these technologies are on more popular sites, and on fewer. */
export function changes(
	{ from, to, sites }: Compared[number],
	ids: string[],
): Changes {
	const moves = ids
		.map((id): Move => {
			const [before, after] = Object.hasOwn(sites.counts, id)
				? sites.counts[id]
				: [0, 0];
			return { id, before, after };
		})
		.sort(
			(a, b) =>
				Math.abs(b.after - b.before) - Math.abs(a.after - a.before) ||
				b.before - a.before,
		);
	const most = (way: 1 | -1) =>
		moves
			.filter(({ before, after }) => way * (after - before) >= LEAST)
			.slice(0, SHOWN);
	return { from, to, sites: sites.sites, up: most(1), down: most(-1) };
}
