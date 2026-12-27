// How one month's counts compare with the month before. Three things can move a
// count without any site changing, and each is left out here:
//
//   - a site that shows its page one month and a block page, an error or nothing
//     the next: only sites that showed their page in both months count
//   - what the catalog asked the live page on the day, which a technology added
//     later never got to ask: only what the saved page itself says counts
//   - today's catalog against an older one: both months are read in one run
//
// The counts in months/ and counts.json are of every site that answered, so
// they are never set against each other to say that something rose or fell.

/** Titles of pages that check the visitor, answered as if they were the site. */
const CHECKING =
	/<title[^>]*>\s*(?:just a moment|one moment, please|client challenge|verifying (?:device|your browser)|attention required|access denied|vercel security checkpoint)/i;

/** Whether a saved page is the site's own, not an error or a block page. */
export const showsPage = (record) =>
	!record.error && record.status === 200 && !CHECKING.test(record.html ?? "");

/**
 * How many sites of a list showed each technology in two months. `before` and
 * `after` hold, by address on the list, the site it led to and what its saved
 * page says, for the addresses that showed their page that month. An address
 * must be in both. Where several lead to one site in either month, the best
 * placed stands for it. Returns the number of sites compared and, for each
 * technology, its count in both months.
 */
export function compare(hosts, before, after) {
	const seen = [new Set(), new Set()];
	const counts = {};
	let compared = 0;
	for (const host of hosts) {
		const pair = [before.get(host), after.get(host)];
		if (!pair[0] || !pair[1]) continue;
		if (pair.some(({ site }, month) => seen[month].has(site))) continue;
		compared++;
		for (const [month, { site, ids }] of pair.entries()) {
			seen[month].add(site);
			for (const id of ids) (counts[id] ??= [0, 0])[month]++;
		}
	}
	return {
		sites: compared,
		counts: Object.fromEntries(
			Object.entries(counts).sort(([a], [b]) => (a < b ? -1 : 1)),
		),
	};
}
