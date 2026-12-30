import { useEffect, useRef, useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import { count } from "virtual:catalog";
import { pages } from "virtual:catalog/pages";
import { More, useNarrow } from "@/components/compare";
import { LINK, TEXT } from "@/components/section";
import Select from "@/components/ui/select";
import { slug } from "@/slug";
import { filterOf, matching, type Filter } from "./filter";
import { Names } from "./names";
import { number } from "./words";

/** How many names a phone shows before it's asked for all. */
const SOME = 40;

/** Every category with a page to list, the most used first. */
const CATEGORIES = [...new Set(pages.map((tech) => tech.category))]
	.map((name) => {
		const list = pages.filter((tech) => tech.category === name);
		return {
			name,
			count: list.length,
			sites: list.reduce((sum, tech) => sum + tech.top, 0),
		};
	})
	.sort((a, b) => b.sites - a.sites);

/** Every page, most used first, or those a name and a category leave. */
export function Directory() {
	const [filter, setFilter] = useState(() => filterOf(location.search));
	const [full, setFull] = useState(false);
	const narrow = useNarrow();
	const names = useRef<HTMLDivElement>(null);
	const { query, category } = filter;
	const list = matching(pages, filter);
	const all = full || !narrow || query !== "" || category !== "";
	const set = (next: Partial<Filter>) => {
		setFilter({ ...filter, ...next });
		if (names.current) names.current.scrollTop = 0;
	};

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

	return (
		<section aria-label="Technologies" data-directory>
			<label className="d:f ai:c g:3 px:4 br:xxl bg:well c:hint fw:os:s fw:ow:2 fw:oc:rim @md:g:4 @md:px:5">
				<IconSearch aria-hidden="true" size={20} className="fs:0 c:quiet" />
				<input
					type="text"
					inputMode="search"
					aria-label="Find a technology"
					placeholder="Find a technology"
					autoComplete="off"
					spellCheck={false}
					value={query}
					onChange={(event) => set({ query: event.currentTarget.value })}
					className="fg:1 min-w:0 h:13 p:0 bw:0 bg:transparent ff:sans fs:lg fw:500 c:label os:none p::c:quiet @md:h:15"
				/>
				<span role="status" className="fs:0 fs:sm fvn:tn">
					{list.length === 1 ? "1 technology" : `${list.length} technologies`}
				</span>
			</label>
			<Select
				label="Category"
				options={[
					{ value: "", label: "All categories" },
					...CATEGORIES.map(({ name, count }) => ({
						value: name,
						label: `${name} (${count})`,
					})),
				]}
				value={category}
				onChange={(category) => set({ category })}
				className="w:100% mt:2 @md:d:none"
			/>
			<nav
				aria-label="Categories"
				data-thin
				className="d:none @md:d:f fd:c oy:auto"
			>
				{[{ name: "", count: pages.length }, ...CATEGORIES].map(
					({ name, count }) => (
						<button
							key={name}
							type="button"
							aria-current={category === name ? "true" : undefined}
							onClick={() => set({ category: name })}
							className={`d:f fs:0 jc:sb g:3 py:2 px:4 bw:0 br:xxl ff:sans fs:md fw:500 ta:l c:p h:c:white fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus ${category === name ? "bg:well c:white" : "bg:transparent c:hint"}`}
						>
							{name || "All"}
							<span className="fs:sm fw:400 c:quiet fvn:tn">{count}</span>
						</button>
					),
				)}
			</nav>
			<div ref={names} data-thin data-list-of-names>
				{list.length > 0 ? (
					<Names list={all ? list : list.slice(0, SOME)} />
				) : (
					<p className={TEXT}>
						Nothing here by that name. Prisharp detects {number(count)}{" "}
						technologies, and only the {pages.length} most used have a page.{" "}
						<a href="/docs/technologies/" className={LINK}>
							See all of them
						</a>
						.
					</p>
				)}
				{!all && list.length > SOME && (
					<More onClick={() => setFull(true)}>Show all {list.length}</More>
				)}
			</div>
		</section>
	);
}
