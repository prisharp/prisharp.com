import { useRef } from "react";
import { Tooltip } from "@base-ui/react/tooltip";
import { crawl, type Listed } from "virtual:catalog/pages";
import { Logo } from "@/components/logo";
import { useSeen } from "@/components/reveal";
import { percent } from "../words";
import "./strips.css";

/** Over this many parts, they are closer to each other. */
const MANY = 25;

const tip = Tooltip.createHandle<Listed>();

/** The text's sizes in strips.css, in pixels, and the room beside it. */
const PHONE = { name: 13, share: 23, first: 34, logo: 22, beside: 22 };
const WIDER = { name: 15, share: 30, first: 44, logo: 30, beside: 30 };

let pen: CanvasRenderingContext2D | null | undefined;
/** How wide a text is, in the site's letters. */
function widthOf(text: string, size: number, weight: number) {
	pen ??= document.createElement("canvas").getContext("2d");
	if (!pen) return text.length * size * 0.6;
	pen.font = `${weight} ${size}px "Geist Variable", sans-serif`;
	return pen.measureText(text).width;
}

const shareOf = (tech: Listed) => percent(tech.top, crawl.sites.opened);

type Part = {
	tech: Listed;
	/** What it has room for; none until the strip is measured. */
	fit?: "name" | "logo" | "none";
	/** Its width in pixels, where its name needs more than its share. */
	width?: number;
	/** Where it starts, in pixels. */
	from: number;
};

/** What each technology's part of a strip this wide has room for. */
export function partsOf(
	list: Listed[],
	width: number,
	narrow: boolean,
	picked?: Listed,
	measure = widthOf,
): Part[] {
	if (!width) return list.map((tech) => ({ tech, from: 0 }));
	const sizes = narrow ? PHONE : WIDER;
	const total = list.reduce((sum, tech) => sum + tech.top, 0);
	const needs = (tech: Listed) =>
		Math.ceil(
			Math.max(
				measure(tech.name, sizes.name, 400),
				measure(
					shareOf(tech),
					tech === list[0] ? sizes.first : sizes.share,
					500,
				),
			),
		) + sizes.beside;
	// the one that's picked has room for its name, whatever its share
	const own = picked
		? Math.min(width, Math.max(needs(picked), (picked.top / total) * width))
		: 0;
	const rest = total - (picked?.top ?? 0);
	let from = 0;
	return list.map((tech) => {
		const mine = tech === picked;
		const wide = mine ? own : (tech.top / rest) * (width - own);
		const part: Part = {
			tech,
			fit:
				mine || wide >= needs(tech) + 2
					? "name"
					: wide >= sizes.logo
						? "logo"
						: "none",
			width: mine ? own : undefined,
			from: Math.round(from),
		};
		from += wide;
		return part;
	});
}

/** A category's technologies in one strip of light, most used first. */
export function Strip({
	list,
	width,
	narrow,
	picked,
}: {
	list: Listed[];
	/** Its width in pixels; 0 until it's known. */
	width: number;
	narrow: boolean;
	/** The one that was asked for, which the others are dimmed beside. */
	picked?: Listed;
}) {
	const box = useRef<HTMLDivElement>(null);
	const seen = useSeen(box);
	return (
		// seen by the box around it: one that is clipped away never is
		<div ref={box}>
			<div
				data-open={seen && width ? "" : undefined}
				data-strip={list.length > MANY ? "many" : ""}
				data-picked={picked ? "" : undefined}
			>
				{partsOf(list, width, narrow, picked).map(({ tech, fit, ...part }) => {
					const link = (
						<a
							href={tech.path}
							data-fit={fit}
							aria-current={tech === picked ? "true" : undefined}
							style={
								{
									flex: part.width ? `0 0 ${part.width}px` : `${tech.top} 0 0`,
									"--color": tech.color,
									"--from": `${-part.from}px`,
								} as React.CSSProperties
							}
						>
							{fit !== "none" && fit && (
								<Logo
									name={tech.icon ?? tech.id}
									label={tech.name}
									lazy
									className=""
								/>
							)}
							<b>{shareOf(tech)}</b>
							<span>{tech.name}</span>
						</a>
					);
					return (
						<Tooltip.Trigger
							key={tech.id}
							handle={tip}
							payload={tech}
							disabled={fit === "name"}
							delay={0}
							render={link}
						/>
					);
				})}
			</div>
		</div>
	);
}

/** The name and share of the part pointed at, for all the strips of a page. */
export function StripTip() {
	return (
		<Tooltip.Root handle={tip} trackCursorAxis="both">
			{({ payload }) => (
				<Tooltip.Portal>
					<Tooltip.Positioner
						side="top"
						sideOffset={14}
						className="zi:50 pe:none"
					>
						<Tooltip.Popup
							data-glass
							className="d:f g:2 px:3 py:1 br:lg c:label fs:sm ws:nw"
						>
							{payload && (
								<>
									{payload.name}
									<b className="fw:500 fvn:tn">{shareOf(payload)}</b>
								</>
							)}
						</Tooltip.Popup>
					</Tooltip.Positioner>
				</Tooltip.Portal>
			)}
		</Tooltip.Root>
	);
}
