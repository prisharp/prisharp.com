import { pages, type Listed } from "virtual:catalog/pages";

/** The page listing every technology that has one of its own. */
export const INDEX = "/technologies/";

/**
 * The technology an address names, none on the list of them all. The host
 * answers with and without the last slash, so both are read.
 */
export const pageOf = (path: string) => {
	const address = path.replace(/(?:\/index\.html|\/)?$/, "/");
	return pages.find((tech) => tech.path === address);
};

export const titleOf = (tech: Listed) =>
	`${tech.name}: how many sites use it, and how to tell · Prisharp`;
