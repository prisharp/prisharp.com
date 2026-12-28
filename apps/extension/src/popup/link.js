// Where a technology's details link to: its page on prisharp.com when it has
// one, which links on to its official website, or else that website. The
// address says nothing about the site it was found on.

import { pages } from "../catalog/pages.js";

export const linkOf = ({ id, website }) =>
	pages.has(id)
		? `https://prisharp.com/technologies/${pages.get(id)}/`
		: website;
