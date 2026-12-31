import { useEffect, useRef } from "react";
import { LINK, TITLE } from "@/components/section";
import { type Camera, fanned, TEXT_SIZE } from "@/technologies/prism/place";
import { addressOf, type Asked } from "./find";
import "@/technologies/prism/prism.css";
import "./missing.css";

/** How each picture's camera saw the floor, for a wide screen and a tall one. */
const WIDE_PICTURE: Camera = {
	width: 1440,
	height: 900,
	turn: 58,
	tilt: 48,
	away: 3.2,
	unit: 360,
	x: 245,
	y: 648,
	from: 1.28,
};
const TALL_PICTURE: Camera = {
	width: 390,
	height: 844,
	turn: 66,
	tilt: 54,
	away: 3.2,
	unit: 143.5,
	x: 31.2,
	y: 341.8,
	from: 1.15,
};
/** How far the light opens to each side in both, in degrees. */
const OPENS = 19;
/** When the wide picture is drawn, as the style sheet says it too. */
const WIDE = "(min-aspect-ratio: 5/4)";
/** The room the header takes, in pixels. */
const HEADER = 76;

/** A technology's traces, lying in the light. */
function Traces({ lines }: { lines: string[] }) {
	const floor = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const element = floor.current;
		const box = element?.parentElement;
		if (!element || !box) return;
		const place = () => {
			const { clientWidth: width, clientHeight: height } = box;
			const wide = matchMedia(WIDE).matches;
			const camera = wide ? WIDE_PICTURE : TALL_PICTURE;
			// the picture covers the box, from the corner the style sheet gives
			const scale = Math.max(width / camera.width, height / camera.height);
			const top = wide ? height - camera.height * scale : 0;
			element.style.transform = `translateY(${top}px) scale(${scale})`;
			const places = fanned(camera, lines, OPENS, {
				right: (width / scale) * 0.955,
				top: (HEADER - top) / scale,
			});
			for (const [index, word] of [...element.children].entries()) {
				(word as HTMLElement).style.transform = places[index];
			}
			element.dataset.placed = "";
		};
		place();
		const watch = new ResizeObserver(place);
		watch.observe(box);
		return () => watch.disconnect();
	}, [lines]);
	return (
		<div
			ref={floor}
			data-floor
			aria-hidden="true"
			style={{ fontSize: TEXT_SIZE }}
		>
			{lines.map((line) => (
				<code key={line}>{line}</code>
			))}
		</div>
	);
}

const anyOf = new Intl.ListFormat("en", { type: "disjunction" });

/** What the page says, for each kind of wrong address. */
function wordsFor(asked: Asked) {
	if (asked.kind === "unwritten") {
		const { tech } = asked;
		return {
			title: `${tech.name} has no page yet`,
			text: tech.brought
				? `Prisharp still spots it, on any site with ${anyOf.format(tech.lines ?? [])}.`
				: "Prisharp still spots it on any site. This is the evidence it looks for.",
			link: {
				url: tech.website ?? "",
				name: `Visit ${new URL(tech.website ?? "").hostname.replace(/^www\./, "")}`,
			},
		};
	}
	if (asked.kind === "unknown") {
		const { name, closest } = asked;
		return {
			title: `We don’t know “${name}”`,
			text: `No technology in Prisharp has that name, so no light came out.${closest ? ` Did you mean ${closest.name}?` : ""}`,
			link: closest
				? { url: addressOf(closest), name: `Go to ${closest.name}` }
				: { url: "/", name: "Go home" },
		};
	}
	return {
		title: "This page doesn’t exist",
		text: "There’s nothing at this address, so no light came out.",
		link: { url: "/", name: "Go home" },
	};
}

/**
 * The page for an address that leads nowhere: the prism up close, with a
 * technology's traces in its light, or no light when nothing has that name.
 */
export function Missing({ asked }: { asked: Asked }) {
	const { title, text, link } = wordsFor(asked);
	const lit = asked.kind === "unwritten";
	useEffect(() => {
		document.title = `${title} · Prisharp`;
	}, [title]);
	return (
		<section data-missing={lit ? "lit" : ""}>
			{lit && (
				<div data-light>
					<Traces lines={asked.tech.lines ?? []} />
				</div>
			)}
			<div data-words>
				<h1
					data-title={title.length > 36 ? "" : "page"}
					className={`${TITLE} ow:bw`}
				>
					{title}
				</h1>
				<p className="m:0 mt:4 max-w:92 c:soft tw:p">{text}</p>
				<p className="d:f fw:w g:5 m:0 mt:5">
					<a href={link.url} className={LINK}>
						{link.name}
					</a>
					<a href="/technologies/" className={LINK}>
						All technologies
					</a>
				</p>
			</div>
		</section>
	);
}
