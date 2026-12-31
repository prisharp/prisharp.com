import { useEffect } from "react";
import { BROWSER, FIREFOX, UNSUPPORTED } from "@/browser";
import { Add } from "@/components/add";
import { Page } from "@/components/page";
import { Reveal } from "@/components/reveal";
import { COLUMN, STRONG, TEXT, Title, TITLE } from "@/components/section";
import { LogosProvider } from "@/landing/logos";
import { Prism } from "@/landing/scene/prism";
import { Trends } from "@/landing/trends";
import { Wall } from "@/landing/wall";
import "@/landing/landing.css";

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
			<Page framed>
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
								The most popular sites lean on <b className={STRONG}>React</b>.
								Further down the list, <b className={STRONG}>jQuery</b> takes
								over.
							</>
						}
					/>
					<Trends />
				</section>
				<section id="end" data-ending className="p:r o:h mt:18 @md:mt:22">
					<div
						data-ending-image
						aria-hidden="true"
						className="p:a t:0 l:0 w:100% h:100%"
					/>
					<Reveal className={`${COLUMN} p:r pt:10 pb:117 @md:pt:27 @md:pb:0`}>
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
								? "It’s an extension for Chrome and Edge on a computer."
								: `${FIREFOX ? "It’s here" : "Also"} for ${OTHERS} and Helium`}
						</p>
					</Reveal>
				</section>
			</Page>
		</LogosProvider>
	);
}
