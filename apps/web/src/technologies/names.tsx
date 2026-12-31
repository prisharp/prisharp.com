import { crawl, type Listed } from "virtual:catalog/pages";
import { Logo } from "@/components/logo";
import { percent } from "./words";

/** How large a name is written, in pixels: the more sites use it, the larger. */
const sizeOf = (tech: Listed) =>
	16 + Math.sqrt((tech.top / crawl.sites.opened) * 1.61) * 30;

/** The size of every name where they are all the same, in pixels. */
const EVEN = 22;

/** Technologies' names, each a link, as large as they are used. */
export function Names({
	list,
	even = false,
}: {
	list: Listed[];
	/** All in one size. */
	even?: boolean;
}) {
	return (
		<ul data-names className="m:0 p:0 sst:none">
			{list.map((tech) => (
				<li key={tech.id}>
					<a
						href={tech.path}
						style={
							{
								"--size": even ? EVEN : sizeOf(tech).toFixed(1),
								"--color": tech.color,
							} as React.CSSProperties
						}
					>
						<Logo
							name={tech.icon ?? tech.id}
							label={tech.name}
							lazy
							className="w:calc(.92em) h:calc(.92em)"
						/>
						{tech.name}
						<small>{percent(tech.top, crawl.sites.opened)}</small>
					</a>
				</li>
			))}
		</ul>
	);
}
