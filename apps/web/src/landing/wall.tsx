import { type CSSProperties, useEffect, useRef, useState } from "react";
import { count } from "virtual:catalog";
import { wall } from "virtual:catalog/landing";
import { Logo } from "@/components/logo";
import { isCalm } from "@/math";
import { useSeen } from "@/components/reveal";
import { COLUMN, STRONG, Title } from "@/components/section";
import { ROWS } from "./wall-logos";

/** How long the count takes, in milliseconds. */
const COUNTED = 1500;

/** The count of technologies, which runs up to itself once it's on screen. */
function Count() {
	const box = useRef<HTMLSpanElement>(null);
	const seen = useSeen(box);
	const [value, setValue] = useState(count);
	useEffect(() => {
		if (!seen || isCalm()) return;
		// from a number as long, so nothing beside it moves
		const from = 10 ** (`${count}`.length - 1);
		let frame = 0;
		let start: number | undefined;
		const step = (time: number) => {
			start ??= time;
			const part = Math.min(1, (time - start) / COUNTED);
			setValue(Math.round(from + (count - from) * (1 - (1 - part) ** 4)));
			if (part < 1) frame = requestAnimationFrame(step);
		};
		frame = requestAnimationFrame(step);
		return () => cancelAnimationFrame(frame);
	}, [seen]);
	return (
		<span ref={box} className="fvn:tn">
			{value}
		</span>
	);
}

const column = (index: number) =>
	({ "--column": Math.floor(index / ROWS) }) as CSSProperties;

/** Logos in their own colors, from white through the rainbow. */
export function Wall() {
	const grid = useRef<HTMLDivElement>(null);
	const seen = useSeen(grid);
	return (
		<section id="wall" className="pt:26 pb:10 o:h @md:pt:38">
			<div className={COLUMN}>
				<Title
					title={
						<>
							<Count /> technologies
							<br />
							and what gives them away
						</>
					}
					text={
						<>
							From React to the cookie banner, each one has{" "}
							<b className={STRONG}>its own signals</b> to look for.
						</>
					}
				/>
				<div
					ref={grid}
					role="img"
					aria-label={`The logos of ${wall.length} of them, sorted by color`}
					data-wall
					data-in={seen ? "" : undefined}
				>
					{wall.map(({ icon, name }, index) => (
						<span key={icon} data-name={name} style={column(index)}>
							<Logo name={icon} className="w:7 h:7" />
						</span>
					))}
				</div>
			</div>
		</section>
	);
}
