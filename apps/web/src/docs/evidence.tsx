import { IconArrowUpRight } from "@tabler/icons-react";
import type { ReactNode } from "react";
import type { catalog } from "virtual:catalog/docs";
import { Ending } from "@/components/ending";
import { LINK } from "@/components/section";
import Drawer from "@/components/ui/drawer";
import { Traces } from "@/technologies/evidence";
import { listOf } from "@/technologies/words";

/**
 * How Prisharp knows one technology, in a drawer over the list: from the right,
 * or from the bottom on a phone.
 */
export function EvidenceDrawer({
	tech,
	logo,
	phone,
	open,
	onOpenChange,
}: {
	tech: (typeof catalog)[number];
	logo: ReactNode;
	phone: boolean;
	open: boolean;
	onOpenChange: (open: boolean) => void;
}) {
	const site = new URL(tech.website).hostname.replace(/^www\./, "");
	const count = tech.evidence.length;
	return (
		<Drawer
			open={open}
			onOpenChange={onOpenChange}
			side={phone ? "bottom" : "right"}
			variant={phone ? "edge" : "flyout"}
			showClose
			title={`How Prisharp spots ${tech.name}`}
			popupClassName={phone ? "bw:0" : "w:120"}
		>
			<div className="d:f fd:c g:5 pt:2">
				<div className="d:f ai:c g:4">
					{logo}
					<div className="d:f fd:c g:1 min-w:0">
						<p className="m:0 fs:xxl fw:500 lh:1 ow:bw">{tech.name}</p>
						<a
							href={tech.website}
							target="_blank"
							rel="noreferrer"
							className="as:fs d:if ai:c g:1 fs:sm c:hint td:none h:c:white fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus"
						>
							{site}
							<IconArrowUpRight aria-hidden="true" className="w:4 h:4" />
						</a>
					</div>
				</div>
				<p className="m:0 fs:sm c:hint">
					{[tech.category, tech.brand !== tech.name && tech.brand]
						.filter(Boolean)
						.join(" · ")}
					{tech.implies.length > 0 &&
						`. ${listOf(tech.implies)} ${tech.implies.length > 1 ? "come" : "comes"} with it.`}
				</p>
				<Ending tech={tech} />
				<div className="d:f fd:c g:3">
					<p className="m:0 fs:sm c:hint">
						{count === 1 ? "The one trace" : `The ${count} traces`} it looks for
					</p>
					<Traces small list={tech.evidence} />
				</div>
				{tech.page && (
					<p className="m:0 fs:sm">
						<a href={tech.page} className={LINK}>
							How many sites use {tech.name}
						</a>
					</p>
				)}
			</div>
		</Drawer>
	);
}
