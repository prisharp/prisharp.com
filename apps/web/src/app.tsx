import { useEffect } from "react";
import { BROWSER, UNSUPPORTED } from "@/browser";
import { GITHUB } from "@/links";
import { Add, AddProvider } from "@/landing/add";
import { Graph } from "@/landing/graph/graph";
import { Head } from "@/landing/head";
import { LogosProvider } from "@/landing/logos";
import { Mark } from "@/landing/mark";
import { Reveal } from "@/landing/reveal";
import { Prism } from "@/landing/scene/prism";
import { COLUMN, STRONG, TEXT, Title, TITLE } from "@/landing/section";
import { Wall } from "@/landing/wall";
import "@/landing/landing.css";

const LINKS = [
	["/docs/", "Docs"],
	["/trends/", "Trends"],
	["/combinations/", "Combinations"],
	["/privacy/", "Privacy"],
	[GITHUB, "GitHub"],
];

/** The other browsers it can be added to. */
const OTHERS = ["Chrome", "Edge", "Opera", "Brave", "Dia"]
	.filter((name) => name !== BROWSER)
	.join(", ");

export function App() {
	// the page is drawn after its address is read, so a link to one of its parts
	// has to be followed once more
	useEffect(() => {
		const part = location.hash.slice(1);
		if (part) document.getElementById(part)?.scrollIntoView();
	}, []);

	return (
		<LogosProvider>
			<div
				data-page
				className="bg:night c:label ff:geist fs:md lh:5 s::bg:accent/25 s::c:label"
			>
				<AddProvider>
					<Head />
					<main>
						<Prism />
						<Wall />
						<section
							id="trends"
							className={`${COLUMN} p:r pt:22 pb:4 @md:pt:32 @md:pb:10`}
						>
							<Title
								title={
									<>
										See what everyone
										<br />
										else is using
									</>
								}
								text={
									<>
										The most popular sites lean on{" "}
										<b className={STRONG}>React</b>. Further down the list,{" "}
										<b className={STRONG}>jQuery</b> takes over.
									</>
								}
							/>
							<Graph />
						</section>
						<section id="end" data-ending className="p:r o:h mt:18 @md:mt:22">
							<div
								data-ending-image
								aria-hidden="true"
								className="p:a t:0 l:0 w:100% h:100%"
							/>
							<Reveal
								className={`${COLUMN} p:r pt:10 pb:117 @md:pt:27 @md:pb:0`}
							>
								<h2 data-title="last" className={TITLE}>
									Which site are
									<br />
									you curious about?
								</h2>
								<p className={`${TEXT} max-w:98 my:6 fs:lg`}>
									Add Prisharp, open the site and click the icon. You’ll see{" "}
									<b className={STRONG}>what it’s made of</b> and{" "}
									<b className={STRONG}>how Prisharp knows</b>.
								</p>
								<Add />
								<p className={`${TEXT} mt:4 fs:sm`}>
									{UNSUPPORTED
										? "It’s an extension for Chrome, Edge and Firefox on a computer."
										: `Also for ${OTHERS} and Helium`}
								</p>
							</Reveal>
						</section>
					</main>
					<footer
						className={`${COLUMN} d:f fd:c g:6 pt:7 pb:10 btw:1 btc:line fs:sm c:hint @md:fd:r @md:ai:c @md:jc:sb @md:py:8`}
					>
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
					</footer>
				</AddProvider>
			</div>
		</LogosProvider>
	);
}
