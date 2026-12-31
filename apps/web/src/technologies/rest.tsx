import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { categories, logoLoaders } from "virtual:catalog/all";
import { catalog } from "virtual:catalog/evidence";
import { Logo, LogosContext } from "@/components/logo";
import EvidenceDrawer from "./drawer";
import { matching, type Filter } from "./filter";

/** The technologies with no page of their own, A to Z. */
const REST = catalog
	.filter((tech) => !tech.page)
	.sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));

/**
 * What a search finds among the technologies with no page of their own, under
 * those that have one. Each opens the traces Prisharp looks for.
 */
export default function Rest({
	filter,
	open,
	onOpen,
	onCount,
	narrow,
}: {
	/** None when only one is open, with nothing searched for. */
	filter: Filter | undefined;
	open: string | null;
	onOpen: (id: string | null) => void;
	onCount: (count: number) => void;
	narrow: boolean;
}) {
	const list = useMemo(() => (filter ? matching(REST, filter) : []), [filter]);
	const asked = catalog.find((tech) => tech.id === open);
	// the last one opened stays in the drawer while it closes
	const [last, setLast] = useState(asked);
	if (asked && asked !== last) setLast(asked);
	const rows = useRef<HTMLUListElement>(null);
	const id = last?.id;
	const opener = useCallback(
		() =>
			rows.current?.querySelector<HTMLElement>(`[data-tech="${id}"]`) ?? null,
		[id],
	);
	useEffect(() => onCount(list.length), [list, onCount]);

	const [logos, setLogos] = useState<Record<string, string>>({});
	const wanted = [
		...new Set([...list, ...(last ? [last] : [])].map((tech) => tech.category)),
	].join("|");
	useEffect(() => {
		let current = true;
		const files = wanted
			.split("|")
			.filter(Boolean)
			.map((name) => logoLoaders[categories.indexOf(name)]());
		void Promise.all(files).then(
			(files) => current && setLogos((old) => Object.assign({}, old, ...files)),
		);
		return () => {
			current = false;
		};
	}, [wanted]);

	return (
		<LogosContext value={logos}>
			<ul ref={rows} data-names="rest" className="m:0 p:0 sst:none">
				{list.map((tech) => (
					<li key={tech.id}>
						<a
							href={`/technologies/?t=${tech.id}`}
							data-tech={tech.id}
							aria-haspopup="dialog"
							onClick={(event) => {
								// a new tab or window opens it there
								if (event.metaKey || event.ctrlKey || event.shiftKey) return;
								event.preventDefault();
								onOpen(tech.id);
							}}
						>
							<Logo
								name={tech.icon ?? tech.id}
								label={tech.name}
								lazy
								className="w:calc(.92em) h:calc(.92em)"
							/>
							{tech.name}
						</a>
					</li>
				))}
			</ul>
			{last && (
				<EvidenceDrawer
					tech={last}
					phone={narrow}
					opener={opener}
					open={Boolean(asked)}
					onOpenChange={(next) => !next && onOpen(null)}
				/>
			)}
		</LogosContext>
	);
}
