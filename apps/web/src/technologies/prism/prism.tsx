import { type ReactNode, useEffect, useRef } from "react";
import { WIDE } from "@/math";
import { parts } from "../colors";
import { linesOf } from "../traces";
import { placed, TALL_PICTURE, TEXT_SIZE, WIDE_PICTURE } from "./place";
import "./prism.css";

/** Whether a color is bright enough for dark text on it. */
const bright = (color: string) => {
	const [r, g, b] = parts(color);
	return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.5;
};

/**
 * A glass prism whose light takes a technology's color, with the traces it
 * leaves lying in the light.
 */
export function Prism({
	color,
	traces,
	children,
}: {
	color: string;
	traces: string[];
	children?: ReactNode;
}) {
	const box = useRef<HTMLDivElement>(null);
	const stage = useRef<HTMLDivElement>(null);
	const lines = linesOf(traces);

	useEffect(() => {
		const element = box.current;
		const floor = stage.current;
		if (!element || !floor) return;
		const place = () => {
			const { clientWidth: width, clientHeight: height } = element;
			const wide = innerWidth >= WIDE;
			const camera = wide ? WIDE_PICTURE : TALL_PICTURE;
			// the picture covers the box, as the style sheet draws it
			const scale = Math.max(width / camera.width, height / camera.height);
			const spare = height - camera.height * scale;
			const top = wide ? spare : 0;
			floor.style.transform = `translateY(${top}px) scale(${scale})`;
			const words = [...floor.children] as HTMLElement[];
			const places = placed(
				camera,
				words.map((word) => word.textContent),
				width / scale,
			);
			for (const [index, word] of words.entries()) {
				word.style.transform = places[index];
			}
			floor.dataset.placed = "";
		};
		place();
		const watch = new ResizeObserver(place);
		watch.observe(element);
		return () => watch.disconnect();
	}, [traces]);

	return (
		<div
			ref={box}
			data-prism
			style={{ "--color": color } as React.CSSProperties}
		>
			<span data-beam aria-hidden="true" />
			<div
				ref={stage}
				data-floor
				aria-hidden="true"
				className="fs:var(--size) c:var(--ink)"
				style={
					{
						"--size": `${TEXT_SIZE}px`,
						"--ink": bright(color) ? "rgb(4 8 9 / .94)" : "#fff",
					} as React.CSSProperties
				}
			>
				{lines.map((line) => (
					<code key={line}>{line}</code>
				))}
			</div>
			{children}
		</div>
	);
}
