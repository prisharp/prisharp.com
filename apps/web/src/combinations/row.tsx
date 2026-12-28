import { type ReactNode, useContext } from "react";
import { Button as Press } from "@base-ui/react/button";
import type { Trend } from "virtual:catalog/trends";
import { Logo, LogosContext } from "@/components/logo";
import Button from "@/components/ui/button";
import { percent, sitesOf } from "@/technologies/words";

export function Title({ children }: { children: ReactNode }) {
	return <h2 className="m:0 ff:sans fw:400 fs:3xl lh:2">{children}</h2>;
}

/** A technology's logo, or its first letter when it has none. */
function Mark({ tech }: { tech: Trend }) {
	const logos = useContext(LogosContext);
	if (tech.icon in logos)
		return <Logo name={tech.icon} lazy className="d:b fs:0 w:5 h:5" />;
	return (
		<span
			aria-hidden="true"
			className="d:f ai:c jc:c fs:0 w:5 h:5 bg:well c:hint fs:sm"
		>
			{tech.name[0]}
		</span>
	);
}

/** Its name, as a link when it has a page of its own. */
export function Name({ tech }: { tech: Trend }) {
	const name = (
		<>
			<Mark tech={tech} />
			<span className="min-w:0 ow:bw">{tech.name}</span>
		</>
	);
	const look = "d:if ai:c g:2 min-w:0 fs:sm c:label";
	if (!tech.path) return <span className={look}>{name}</span>;
	return (
		<a
			href={tech.path}
			className={`${look} td:none h:c:accent fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus`}
		>
			{name}
		</a>
	);
}

/** The rest of a list, a press away. */
export function More({
	count,
	onClick,
}: {
	count: number;
	onClick: () => void;
}) {
	return (
		<Button
			variant="secondary"
			size="sm"
			shape="none"
			className="as:fs"
			onClick={onClick}
		>
			Show all {count}
		</Button>
	);
}

/** What is used together, on how many sites, and how much of the first one's that is. */
export function Combination({
	tools,
	count,
	onOpen,
}: {
	tools: Trend[];
	count: number;
	/** Opens the sites named for it; none where they aren't listed. */
	onOpen?: () => void;
}) {
	return (
		<li className="d:f ai:c jc:sb g:4 py:3 bbw:1 bbc:line">
			<span className="d:f fw:w ai:c g:2 min-w:0">
				{tools.map((tech, index) => (
					<span key={tech.id} className="d:if ai:c g:2 min-w:0">
						{index > 0 && <span className="c:hint">+</span>}
						<Name tech={tech} />
					</span>
				))}
			</span>
			<span className="fs:0 ta:r fs:sm">
				{onOpen ? (
					<Press
						aria-label={`See sites with ${tools.map((tech) => tech.name).join(", ")}: ${sitesOf(count)}`}
						onClick={onOpen}
						className="m:0 p:0 bw:0 bg:transparent ff:mono fs:sm c:label td:u tuo:4 c:p h:c:accent fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus"
					>
						{sitesOf(count)}
					</Press>
				) : (
					sitesOf(count)
				)}
				<span className="d:b fs:xs c:hint">
					{percent(count, tools[0].top)} of {tools[0].name}
				</span>
			</span>
		</li>
	);
}
