import { lines, visits } from "virtual:catalog/landing";
import { Graph } from "@/components/graph/graph";
import { Logo } from "@/components/logo";
import { number, share } from "@/technologies/words";

const MONTH = new Intl.DateTimeFormat("en", {
	month: "long",
	year: "numeric",
	timeZone: "UTC",
}).format(new Date(visits.to));

/** The graph of a few technologies, with the share of all the sites each has. */
export function Trends() {
	return (
		<figure className="m:0">
			<Graph lines={lines} className="h:95 @md:h:clamp(26rem,64vh,34rem)" />
			<figcaption className="d:f fd:c g:6 mt:6 @md:fd:r @md:jc:sb @md:ai:fe @md:g:12 @md:mt:9">
				<ul className="d:f fw:w cg:7 rg:5 m:0 p:0 sst:none @md:fw:nw @md:cg:10">
					{lines.map((line) => (
						<li key={line.id}>
							<span className="d:f ai:c g:2 c:soft">
								<Logo name={line.icon} className="w:4 h:4" />
								{line.name}
							</span>
							<b
								data-figure
								className="d:b mt:1 fw:500 fs:xxl lh:1 c:label fvn:tn"
							>
								{share(line.count, visits.opened)}
							</b>
						</li>
					))}
				</ul>
				<p className="m:0 max-w:84 fs:sm lh:5 c:hint">
					Share of all {number(visits.opened)} sites Prisharp visited in {MONTH}
					. Each point on the graph covers 1,000 places on the popularity
					list.{" "}
				</p>
			</figcaption>
		</figure>
	);
}
