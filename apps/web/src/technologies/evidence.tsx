import type { Detail } from "virtual:catalog/pages";

/** The traces a technology leaves, each with what it is, in its color. */
export function Traces({
	list,
	color,
	small = false,
}: {
	list: Detail["evidence"];
	/** White without one. */
	color?: string;
	/** In a drawer, with what each is under it. */
	small?: boolean;
}) {
	return (
		<ul className="m:0 p:0 sst:none">
			{list.map(({ kind, text, weak }) => (
				<li
					key={`${kind} ${text}`}
					className={`d:f fd:c g:1 py:4 btw:1 btc:line ${small ? "" : "@md:fd:r @md:ai:bl @md:jc:sb @md:g:6 @md:py:5"}`}
				>
					<code
						className={`min-w:0 ff:mono lh:5 ow:bw c:label ${small ? "fs:md" : "fs:md @md:fs:xl"}`}
						style={{ color }}
					>
						{text}
					</code>
					<span className="fs:0 fs:sm c:hint">
						{kind}
						{weak && ", needs a second"}
					</span>
				</li>
			))}
		</ul>
	);
}
