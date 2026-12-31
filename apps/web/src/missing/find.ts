import { known } from "virtual:catalog/known";
import { slug } from "@/slug";

export type Known = (typeof known)[number];

/** What an address asked for: nothing by name, a technology, or an unknown one. */
export type Asked =
	| { kind: "page" }
	| { kind: "unwritten"; tech: Known }
	| { kind: "unknown"; name: string; closest?: Known };

/** The longest name it repeats. */
const LONGEST = 32;

/** The name in a technology's address, as it was typed. */
function nameIn(path: string) {
	const [, name] = /^\/technologies\/([^/]+)\/?$/.exec(path) ?? [];
	if (!name || name === "index.html") return undefined;
	try {
		return decodeURIComponent(name).trim() || undefined;
	} catch {
		return name;
	}
}

const bare = (text: string) => slug(text).replaceAll("-", "");

/** How many letters to add, drop, change or swap to get from one to the other. */
export function apart(a: string, b: string) {
	let before: number[] = [];
	let last = Array.from({ length: b.length + 1 }, (_, index) => index);
	for (let i = 1; i <= a.length; i++) {
		const row = [i];
		for (let j = 1; j <= b.length; j++) {
			const same = a[i - 1] === b[j - 1];
			row[j] = Math.min(
				last[j] + 1,
				row[j - 1] + 1,
				last[j - 1] + (same ? 0 : 1),
			);
			if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
				row[j] = Math.min(row[j], before[j - 2] + 1);
			}
		}
		before = last;
		last = row;
	}
	return last[b.length];
}

/** The technology whose name or id is closest, the most used of equals. */
function closestTo(name: string) {
	const typed = bare(name);
	if (typed.length < 2) return undefined;
	// a letter off in a short name, and up to three in a long one
	const most = Math.min(3, Math.floor(typed.length / 3));
	let best: Known | undefined;
	let least = most + 1;
	for (const tech of known) {
		for (const own of [bare(tech.name), bare(tech.id)]) {
			if (Math.abs(own.length - typed.length) >= least) continue;
			const far = apart(typed, own);
			if (far < least) [best, least] = [tech, far];
		}
	}
	return best;
}

/** Where a technology is on the site: its page, or the list opened on it. */
export const addressOf = (tech: Known) =>
	tech.page ?? `/technologies/?t=${tech.id}`;

/** What a wrong address asked for. */
export function asked(path: string): Asked {
	const name = nameIn(path);
	if (!name) return { kind: "page" };
	const tech = known.find((tech) => slug(tech.name) === name.toLowerCase());
	if (tech && !tech.page) return { kind: "unwritten", tech };
	return {
		kind: "unknown",
		name: name.length > LONGEST ? `${name.slice(0, LONGEST - 1)}…` : name,
		closest: tech ?? closestTo(name),
	};
}
