import {
	stacks,
	technologies,
	type Stack as Listed,
	type Trend,
} from "virtual:catalog/stacks";

const byId = new Map(technologies.map((tech) => [tech.id, tech]));

export type Stack = Omit<Listed, "ids"> & {
	/** Its technologies' ids, as an address names it: "nextjs+tailwind". */
	key: string;
	tools: Trend[];
};

/** What the top sites use together, most sites first. */
export const STACKS: Stack[] = stacks.map(({ ids, ...rest }) => ({
	...rest,
	key: ids.join("+"),
	tools: ids.map((id) => byId.get(id) as Trend),
}));

/** The stacks with a technology, or all of them. */
export const stacksWith = (id = "") =>
	STACKS.filter(({ tools }) => !id || tools.some((tech) => tech.id === id));

/** The technologies in any stack, A to Z. */
export const PARTS = technologies.toSorted((a, b) =>
	a.name.localeCompare(b.name, "en", { sensitivity: "base" }),
);

/** The stack an address names, else the first. */
export const stackOf = (hash: string) =>
	STACKS.find(({ key }) => key === decodeURIComponent(hash.slice(1))) ??
	STACKS[0];
