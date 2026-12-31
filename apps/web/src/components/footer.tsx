import { GITHUB } from "@/links";
import { Mark } from "./mark";
import { COLUMN } from "./section";

const LINKS = [
	["/technologies/", "What do we detect?"],
	["/trends/", "Trends"],
	["/stacks/", "Tech stacks"],
	["/privacy/", "Privacy"],
	[GITHUB, "GitHub"],
];

export function Footer() {
	return (
		<footer className={COLUMN}>
			<div className="d:f fd:c g:6 pt:7 pb:10 btw:1 btc:line fs:sm c:hint @md:py:8 @lg:fd:r @lg:ai:c @lg:jc:sb">
				<span className="d:f c:label">
					<Mark />
				</span>
				<nav aria-label="Site" className="d:f fw:w cg:5 rg:3 @md:cg:6">
					{LINKS.map(([url, name]) => (
						<a
							key={url}
							href={url}
							className="c:hint td:none tp:c tdu:150 h:c:white br:sm fv:os:s fv:ow:1 fv:oo:2 fv:oc:focus/45"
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
