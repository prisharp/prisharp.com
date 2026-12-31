import { useEffect, useRef } from "react";
import { LINK, TITLE } from "@/components/section";
import { addressOf, type Asked } from "./find";
import { startScene } from "./scene";
import "./missing.css";

const anyOf = new Intl.ListFormat("en", { type: "disjunction" });

/** What the page says, for each kind of wrong address. */
function wordsFor(asked: Asked) {
	if (asked.kind === "unwritten") {
		const { tech } = asked;
		return {
			title: `${tech.name} has no page yet`,
			text: tech.brought
				? `Prisharp still spots it, on any site with ${anyOf.format(tech.lines ?? [])}.`
				: "Prisharp still spots it on any site.",
			evidence: tech.brought ? undefined : tech.lines?.[0],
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
 * The page for an address that leads nowhere: the prism in a card as large as
 * the screen, with its light, or with none when nothing has that name.
 */
export function Missing({ asked }: { asked: Asked }) {
	const { title, text, evidence, link } = wordsFor(asked);
	const lit = asked.kind === "unwritten";
	const canvas = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		document.title = `${title} · Prisharp`;
	}, [title]);
	useEffect(
		() => (canvas.current ? startScene(canvas.current, lit) : undefined),
		[lit],
	);
	return (
		<section data-missing>
			<canvas ref={canvas} aria-hidden="true" />
			<div data-words>
				<h1
					data-title={title.length > 36 ? "" : "page"}
					className={`${TITLE} ow:bw`}
				>
					{title}
				</h1>
				<p className="m:0 mt:4 max-w:92 c:soft tw:p">{text}</p>
				{evidence && (
					<p className="m:0 mt:2 o:h to:e ws:nw us:none c:quiet fs:sm">
						Evidence: <code className="ff:mono">{evidence}</code>
					</p>
				)}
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
