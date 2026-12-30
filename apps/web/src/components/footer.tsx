import { GITHUB } from "@/links";
import { Mark } from "./mark";
import { COLUMN } from "./section";

const LINKS = [
	["/technologies/", "Technologies"],
	["/trends/", "Trends"],
	["/stacks/", "Stacks"],
	["/docs/", "Docs"],
	["/privacy/", "Privacy"],
	[GITHUB, "GitHub"],
];

export function Footer() {
	return (
		<footer className={COLUMN}>
			<div className="d:f fd:c g:6 pt:7 pb:10 btw:1 btc:line fs:sm c:hint @md:fd:r @md:ai:c @md:jc:sb @md:py:8">
				<span className="d:f c:label">
					<Mark />
				</span>
				<nav aria-label="Site" className="d:f fw:w cg:5 rg:3 @md:cg:6">
					{LINKS.map(([url, name]) => (
						<a
							key={url}
							href={url}
							className="c:hint td:none tp:c tdu:150 h:c:white fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus"
						>
							{name}
						</a>
					))}
				</nav>
				<span>© 2026 Prisharp · MIT License</span>
			</div>
		</footer>
	);
}
