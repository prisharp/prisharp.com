import { useEffect, useState } from "react";
import { IconChevronDown, IconSearch, IconX } from "@tabler/icons-react";
import { crawl, pages, type Listed } from "virtual:catalog/pages";
import Button from "@/components/ui/button";
import Field from "@/components/ui/field";
import { LINK } from "@/docs/layout";
import { slug } from "@/slug";
import { Mark } from "./board";
import { filterOf, matching, type Filter } from "./filter";
import { share } from "./head";

/** The categories that have a page to list, A to Z, with how many. */
const CATEGORIES = [...new Set(pages.map((tech) => tech.category))]
	.sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }))
	.map((name) => ({
		name,
		count: pages.filter((tech) => tech.category === name).length,
	}));

/** Links to technologies' pages, with the share of sites each shows on. */
function Links({ list, className }: { list: Listed[]; className: string }) {
	return (
		<ul className={`m:0 p:0 sst:none btc:line ${className}`}>
			{list.map((tech) => (
				<li key={tech.id} className="bbw:1 bbc:line">
					<a
						href={tech.path}
						className="d:f ai:c g:3 py:3 px:2 fs:sm c:label td:none h:bg:raised h:c:accent fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus"
					>
						<Mark id={tech.id} className="w:5 h:5" lazy />
						<span className="fg:1 min-w:0 ow:bw">{tech.name}</span>
						<span className="d:none c:hint @sm:d:i">{tech.category}</span>
						<span className="w:16 ta:r c:hint">
							{share(tech.top, crawl.sites.opened)}
						</span>
					</a>
				</li>
			))}
		</ul>
	);
}

/** Every page, most used first, or those a name and a category leave. */
export function Ranking() {
	const [filter, setFilter] = useState(() => filterOf(location.search));
	const { query, category } = filter;
	const list = matching(pages, filter);
	const all = !query && !category;
	const set = (next: Partial<Filter>) => setFilter({ ...filter, ...next });

	// in the address, so a filtered list can be linked to
	useEffect(() => {
		const search = new URLSearchParams(location.search);
		search.delete("q");
		search.delete("category");
		if (query.trim()) search.set("q", query.trim());
		if (category) search.set("category", slug(category));
		const text = search.toString();
		history.replaceState(
			history.state,
			"",
			`${location.pathname}${text && `?${text}`}${location.hash}`,
		);
	}, [query, category]);

	// down one column, then on in a second
	const half = Math.ceil(list.length / 2);
	return (
		<section aria-label="Technologies" className="d:f fd:c g:5">
			<search className="d:f fd:c g:3 @sm:fd:r @sm:ai:c">
				<Field
					type="text"
					inputMode="search"
					aria-label="Find a technology"
					placeholder="Find a technology"
					autoComplete="off"
					spellCheck={false}
					shape="none"
					icon={<IconSearch aria-hidden="true" className="w:4 h:4" />}
					className="w:100% @sm:w:72"
					value={query}
					onChange={(event) => set({ query: event.currentTarget.value })}
				/>
				<span className="p:r d:f ai:c w:100% @sm:w:72">
					<select
						aria-label="Category"
						value={category}
						onChange={(event) => set({ category: event.target.value })}
						data-select
						className="w:100% h:9 pl:3 pr:9 m:0 bg:field bs-o:key c:label ff:mono fs:md @sm:fs:sm bw:1 bc:rim c:p fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus"
					>
						<option value="">All categories</option>
						{CATEGORIES.map(({ name, count }) => (
							<option key={name} value={name}>
								{name} ({count})
							</option>
						))}
					</select>
					<IconChevronDown
						aria-hidden="true"
						className="p:a r:3 w:4 h:4 c:hint pe:none"
					/>
				</span>
				<p role="status" className="m:0 fs:sm c:hint @sm:ml:auto">
					{list.length === 1 ? "1 technology" : `${list.length} technologies`}
				</p>
				{!all && (
					<Button
						size="sm"
						shape="none"
						variant="ghost"
						className="as:fs g:1 @sm:as:c"
						onClick={() => setFilter({ query: "", category: "" })}
					>
						<IconX aria-hidden="true" className="w:4 h:4" />
						Clear
					</Button>
				)}
			</search>
			{list.length > 0 ? (
				<div className="d:g @lg:gtc:2 @lg:cg:12 @lg:ai:fs">
					<Links list={list.slice(0, half)} className="btw:1" />
					{list.length > 1 && (
						<Links list={list.slice(half)} className="@lg:btw:1" />
					)}
				</div>
			) : (
				<p className="m:0 py:6 btw:1 bbw:1 btc:line bbc:line fs:md c:hint lh:6">
					Nothing here by that name. Only technologies on at least 20 of the
					sites are listed.{" "}
					<a href="/docs/technologies/" className={LINK}>
						See everything Prisharp detects
					</a>
					.
				</p>
			)}
		</section>
	);
}
