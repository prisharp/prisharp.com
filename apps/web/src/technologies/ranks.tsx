import { crawl, type Listed } from "virtual:catalog/pages";
import { Logo } from "@/components/logo";
import { percent } from "./words";

/** What the list says of each once it's asked for: see `loadUsed`. */
export type Used = Record<string, { place?: number; sites: string[] }>;

/** Technologies in a table, most used first, with a few sites that use each. */
export function Ranks({
	list,
	used,
	picked,
}: {
	list: Listed[];
	/** None until it's loaded. */
	used?: Used;
	picked?: Listed;
}) {
	return (
		<table data-ranks>
			<thead>
				<tr>
					<th scope="col">
						<span data-unseen className="p:a">
							Place
						</span>
					</th>
					<th scope="col">Technology</th>
					<th scope="col">Sites</th>
					<th scope="col">Used by</th>
				</tr>
			</thead>
			<tbody>
				{list.map((tech, at) => (
					<tr
						key={tech.id}
						data-lit
						data-on={tech === picked ? "" : undefined}
						style={{ "--color": tech.color } as React.CSSProperties}
					>
						<td>{at + 1}</td>
						<td>
							<a
								href={tech.path}
								className="d:f ai:c g:3 min-w:0 py:4 fw:500 c:label td:none h:td:u tuo:4 fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus"
							>
								<Logo
									name={tech.icon ?? tech.id}
									label={tech.name}
									lazy
									className="w:5 h:5"
								/>
								<span className="min-w:0">{tech.name}</span>
							</a>
						</td>
						<td>{percent(tech.top, crawl.sites.opened)}</td>
						<td>{used?.[tech.id]?.sites.slice(0, 3).join(", ")}</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}
