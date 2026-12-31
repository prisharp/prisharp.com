import { IconArrowUpRight } from "@tabler/icons-react";
import { endingOf } from "extension/ending";

type Props = { tech: { ending?: Ending } };

/** That a technology is shutting down, or no longer supported, under its name. */
export function EndingLabel({ tech }: Props) {
	const ending = endingOf(tech);
	if (!ending) return null;
	return <span className="d:b fs:xs c:warn">{ending.label}</span>;
}

/** The same with its date, and a link to the official page that says so. */
export function Ending({
	tech,
	className = "",
}: Props & { className?: string }) {
	const ending = endingOf(tech);
	if (!ending) return null;
	return (
		<p className={`d:f fw:w ai:c cg:3 rg:1 m:0 fs:sm ${className}`}>
			<span className="fw:500 c:warn">{ending.text}</span>
			<a
				href={ending.source}
				target="_blank"
				rel="noreferrer"
				className="d:if ai:c g:1 c:accent td:none h:td:u br:sm fv:os:s fv:ow:1 fv:oo:2 fv:oc:focus/45"
			>
				{new URL(ending.source).hostname}
				<IconArrowUpRight aria-hidden="true" className="w:3 h:3" />
			</a>
		</p>
	);
}
