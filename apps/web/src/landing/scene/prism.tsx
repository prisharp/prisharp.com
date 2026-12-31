import { useEffect, useRef, useState } from "react";
import { names } from "virtual:catalog/landing";
import { UNSUPPORTED } from "@/browser";
import { Add } from "@/components/add";
import { draw, EVIDENCE, pick } from "../evidence";
import { Logo } from "@/components/logo";
import { COLUMN, STRONG, TEXT, TITLE } from "@/components/section";
import { startScene } from "./scene";

const LAYER = "p:a l:0 r:0 zi:10";

/**
 * The page's opening: the prism with the first words, and then the evidence,
 * told in the same scene as the page scrolls.
 */
export function Prism() {
	const section = useRef<HTMLElement>(null);
	const stage = useRef<HTMLDivElement>(null);
	const canvas = useRef<HTMLCanvasElement>(null);
	const opening = useRef<HTMLDivElement>(null);
	const proof = useRef<HTMLDivElement>(null);
	const hint = useRef<HTMLParagraphElement>(null);
	const scene = useRef<ReturnType<typeof startScene>>(undefined);
	const [shown, setShown] = useState(0);
	const [failed, setFailed] = useState(false);
	// the built page is the same for everyone; each visit draws its own
	const [evidence] = useState(() =>
		(import.meta.env.SSR ? pick(EVIDENCE) : draw()).map((one) => ({
			...one,
			name: names[one.id],
		})),
	);

	useEffect(() => {
		if (
			!section.current ||
			!stage.current ||
			!canvas.current ||
			!opening.current ||
			!proof.current ||
			!hint.current
		) {
			return;
		}
		const started = startScene({
			section: section.current,
			stage: stage.current,
			canvas: canvas.current,
			opening: opening.current,
			proof: proof.current,
			hint: hint.current,
			evidence,
			onShow: setShown,
			onFail: () => setFailed(true),
		});
		scene.current = started;
		return () => started.stop();
	}, [evidence]);

	return (
		<section
			ref={section}
			data-scene
			className="p:r h:calc(357vh) @md:h:calc(372vh)"
		>
			<div
				ref={stage}
				data-stage
				data-still={failed ? "" : undefined}
				className="p:st t:0 h:svh o:h"
			>
				<canvas
					ref={canvas}
					role="img"
					aria-label="White light goes into a glass prism and comes out in the colors of technology logos"
					className={`p:a t:0 l:0 w:100% h:100% ${failed ? "d:none" : "d:b"}`}
				/>
				<div
					ref={opening}
					className={`${COLUMN} ${LAYER} o:var(--seen) v:var(--shown) tty:var(--move) t:22 @md:t:clamp(5.75rem,13.5vh,9.5rem)`}
				>
					<h1 data-title="first" className={`${TITLE} mb:4 @md:mb:6`}>
						See what any
						<br />
						site is built with
					</h1>
					<p
						className={`${TEXT} max-w:85 mb:5 @md:max-w:100 @md:mb:8 @md:fs:lg`}
					>
						Put any page through Prisharp and see{" "}
						<b className={STRONG}>every framework, library and host</b> it’s
						made of, <b className={STRONG}>with evidence</b> for each.
					</p>
					<div data-buttons className="d:f fw:w g:3">
						<Add />
						<a href="#evidence" data-button={UNSUPPORTED ? "" : "quiet"}>
							See how it works
						</a>
					</div>
					{UNSUPPORTED && (
						<p className={`${TEXT} mt:4 fs:sm`}>
							It’s an extension for Chrome and Edge on a computer.
						</p>
					)}
				</div>
				<div
					ref={proof}
					data-proof
					className={`${COLUMN} ${LAYER} o:var(--seen) v:var(--shown,hidden) tty:var(--move) t:0 b:0 pe:none`}
				>
					<div className="pt:21 @md:pt:clamp(6rem,14vh,9.5rem)">
						<h2 data-title className={TITLE}>
							Every answer
							<br />
							shows its work
						</h2>
						<p className={`${TEXT} max-w:95 mt:3 @md:mt:5`}>
							Each technology leaves{" "}
							<b className={STRONG}>a line in the page</b> that gives it away.
							Prisharp finds it and shows it to you.
						</p>
					</div>
					<ol
						data-evidence
						className="p:a l:5 b:5 d:f ai:c g:6 m:0 p:0 pb:8 sst:none @md:l:8 @md:b:clamp(1.25rem,5vh,3.5rem) @md:g:8"
					>
						{evidence.map((one, index) => {
							const on = index === shown;
							return (
								<li key={one.id}>
									<button
										type="button"
										aria-label={one.name}
										aria-current={on ? "true" : undefined}
										onClick={() => scene.current?.show(index)}
										className={`d:f ai:c g:3 p:0 bw:0 bg:transparent ff:sans fs:lg fw:500 c:p pe:auto tp:o tdu:300 h:o:100 h:c:white br:sm fv:os:s fv:ow:1 fv:oo:4 fv:oc:focus/80 @prm:tp:none ${on ? "o:100 c:white" : "o:60 c:hint"}`}
									>
										<Logo name={one.id} className="w:6 h:6" />
										<span className={on ? "" : "d:none @md:d:i"}>
											{one.name}
										</span>
									</button>
									<p
										className={`p:a l:0 b:0 m:0 c:soft fs:sm ws:nw tp:o tdu:300 @md:fs:md @prm:tp:none ${on ? "o:100" : "o:0"}`}
									>
										{one.text}{" "}
										<code className={failed ? "ff:mono c:white" : "d:none"}>
											{one.signal}
										</code>
									</p>
								</li>
							);
						})}
					</ol>
				</div>
				<p
					ref={hint}
					data-hint
					aria-hidden="true"
					className="d:none p:a zi:20 l:50% ttx:-50% o:var(--seen) b:6 m:0 pb:7 fs:sm c:hint @md:d:b"
				>
					Scroll
				</p>
			</div>
			<span id="evidence" className="p:a l:0 t:calc(128vh) @md:t:calc(143vh)" />
		</section>
	);
}
