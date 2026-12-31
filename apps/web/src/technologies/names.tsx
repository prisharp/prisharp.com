import { crawl, type Listed } from "virtual:catalog/pages";
import { Logo } from "@/components/logo";
import { percent } from "./words";

/** Technologies' names, each a link, with how many popular sites use it. */
export function Names({ list }: { list: Listed[] }) {
	return (
		<ul data-names className="m:0 p:0 sst:none">
			{list.map((tech) => (
				<li key={tech.id}>
					<a
						href={tech.path}
						style={{ "--color": tech.color } as React.CSSProperties}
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
