import { IconArrowUpRight } from "@tabler/icons-react";
import type { catalog } from "virtual:catalog/evidence";
import { Ending } from "@/components/ending";
import { Logo } from "@/components/logo";
import { LINK } from "@/components/section";
import Drawer from "@/components/ui/drawer";
import { Traces } from "./evidence";
import { listOf } from "./words";

/**
 * How Prisharp knows one technology, in a drawer over the list: from the right,
 * or from the bottom on a phone.
 */
export default function EvidenceDrawer({
	tech,
	phone,
	open,
	onOpenChange,
}: {
	tech: (typeof catalog)[number];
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
			popupClassName={phone ? undefined : "w:120"}
		>
			<div className="d:f fd:c g:5 pt:2">
				<div className="d:f ai:c g:4">
					<Logo
						name={tech.icon ?? tech.id}
						label={tech.name}
						className="w:12 h:12"
					/>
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
