import {
	combinations,
	technologies,
	type Combined,
	type Trend,
} from "virtual:catalog/combinations";

const byId = new Map(technologies.map((tech) => [tech.id, tech]));

export type Together = Omit<Combined, "ids"> & { tools: Trend[] };

/** What the top sites use together: all of it, or only with each of these. */
export const together = (...picked: string[]): Together[] => {
	// an empty choice is any technology
	const chosen = picked.filter(Boolean);
	return combinations
		.filter(({ ids }) => chosen.every((id) => ids.includes(id)))
		.map(({ ids, ...rest }) => ({
			...rest,
			// the ones asked for first, so each line reads from them
			tools: [...chosen, ...ids.filter((id) => !chosen.includes(id))].map(
				(id) => byId.get(id) as Trend,
			),
		}));
};

/** The technologies used with this one in any combination, or in any at all, A to Z. */
export const partners = (id = ""): Trend[] =>
	[...new Set(together(id).flatMap(({ tools }) => tools))]
		.filter((tech) => tech.id !== id)
		.sort((a, b) =>
			a.name.localeCompare(b.name, "en", { sensitivity: "base" }),
		);
