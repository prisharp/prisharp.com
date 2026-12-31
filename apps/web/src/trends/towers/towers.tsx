import { useEffect, useRef, useState } from "react";
import type { Trend } from "virtual:catalog/trends";
import { Logo } from "@/components/logo";
import { clamp, isCalm, mix, smooth } from "@/math";
import { finish, FLOOR, glow, type Tower, towers } from "./draw";
import "./towers.css";

/** How long the towers take to grow, in milliseconds. */
const GROWN = 1100;
/** How long they take to turn into those of another list. */
const TURNED = 650;
/** The room over the highest one, for its number. */
const OVER = 46;
/** The widest a tower and the room beside it get. */
const WIDEST = 112;
/** A device that takes longer than this to draw them, in ms, gets a still. */
const SLOW = 45;
/** One that draws them sharp in less than this, in ms, does as they move too. */
const FAST = 11;

/** A glass tower for each technology, as high as its share, in percent. */
export function Towers({
	list,
}: {
	/** The same from one render to the next, or they grow again. */
	list: { tech: Trend; share: number }[];
}) {
	const canvas = useRef<HTMLCanvasElement>(null);
	const row = useRef<HTMLUListElement>(null);
	const [flat, setFlat] = useState(false);
	// by place, so another list turns each tower into the one that takes its place
	const now = useRef<Tower[]>([]);
	const over = useRef<string>(undefined);
	const go = useRef<() => void>(undefined);
	const drawing = useRef<ReturnType<typeof towers>>(undefined);
	const slow = useRef<boolean>(undefined);
	const fast = useRef<boolean>(undefined);

	useEffect(() => {
		const element = canvas.current;
		if (!element) return;
		const setUp = () => {
			try {
				drawing.current = towers(element);
			} catch (error) {
				console.warn("The towers aren't drawn:", error);
			}
			setFlat(!drawing.current);
		};
		setUp();
		const stopped = new AbortController();
		const { signal } = stopped;
		element.addEventListener(
			"webglcontextlost",
			(event) => {
				event.preventDefault();
				drawing.current = undefined;
			},
			{ signal },
		);
		element.addEventListener(
			"webglcontextrestored",
			() => {
				setUp();
				go.current?.();
			},
			{ signal },
		);
		return () => stopped.abort();
	}, []);

	useEffect(() => {
		const element = canvas.current;
		const names = row.current;
		if (!element || !names) return;
		const calm = isCalm();
		const from = now.current;
		const first = from.length === 0;
		const lights = list.map(({ tech }) => glow(tech.color));
		const most = Math.max(...list.map(({ share }) => share), 0.001);
		const began = performance.now();
		let frame = 0;
		let grown = calm;

		const draw = (density: number) => {
			const unit = Math.min(WIDEST, element.clientWidth / list.length);
			names.style.width = `${unit * list.length}px`;
			for (const [index, tower] of now.current.entries()) {
				(names.children[index] as HTMLElement).style.setProperty(
					"--height",
					`${tower.height}px`,
				);
			}
			drawing.current?.(now.current, unit, density);
		};
		const step = (time: number) => {
			frame = 0;
			const jump = grown || slow.current;
			const part = (time - began) / (first ? GROWN : TURNED);
			const room = element.clientHeight - FLOOR - OVER;
			let busy = false;
			now.current = list.map(({ tech, share }, index) => {
				const old = from[index];
				const to = (share / most) * room;
				const u = jump ? 1 : clamp(first ? part * 1.45 - index * 0.04 : part);
				if (u < 1) busy = true;
				const eased = first ? 1 - (1 - u) ** 4 : smooth(u);
				const height = mix(old?.height ?? 0, to, eased);
				const light = lights[index].map((to, at) =>
					mix(old?.light[at] ?? to, to, eased),
				);
				const goal = !over.current ? 1 : over.current === tech.id ? 1.2 : 0.4;
				const was = now.current[index]?.lit ?? 1;
				let lit = was + (goal - was) * 0.22;
				// drawn less sharp, a tower's edges are wider: where they can't be
				// sharp as the light moves, it changes at once
				const jumps = calm || slow.current || (grown && !fast.current);
				if (jumps || Math.abs(goal - lit) < 0.01) lit = goal;
				else busy = true;
				return { height, lit, light };
			});
			if (!busy) grown = true;
			const sharp = Math.min(2, (devicePixelRatio || 1) * 1.5);
			// tried once, with the towers at half their height
			const tried = fast.current === undefined && !slow.current && part > 0.5;
			const before = performance.now();
			draw(slow.current || (busy && !fast.current && !tried) ? 1 : sharp);
			if (tried && drawing.current) {
				finish(element);
				fast.current = performance.now() - before < FAST;
			}
			// one that takes long is drawn once, as it ends
			if (slow.current === undefined && drawing.current) {
				finish(element);
				slow.current = performance.now() - before > SLOW;
			}
			if (busy) frame = requestAnimationFrame(step);
		};
		const kick = () => {
			frame ||= requestAnimationFrame(step);
		};
		go.current = kick;
		kick();
		let width = element.clientWidth;
		const watch = new ResizeObserver(() => {
			if (element.clientWidth === width) return;
			width = element.clientWidth;
			kick();
		});
		watch.observe(element);
		return () => {
			watch.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [list]);

	const point = (id?: string) => {
		over.current = id;
		go.current?.();
	};
	return (
		<div data-towers data-flat={flat ? "" : undefined} className="p:r">
			<canvas ref={canvas} aria-hidden="true" className="d:b w:100%" />
			<ul ref={row} className="p:r d:f mx:auto mb:0 p:0 sst:none">
				{list.map(({ tech, share }, place) => (
					// oxlint-disable-next-line react/no-array-index-key -- a tower is its place
					<li key={place} className="p:r f:1 min-w:0">
						<a
							href={tech.path}
							onPointerEnter={() => point(tech.id)}
							onPointerLeave={() => point()}
							onFocus={() => point(tech.id)}
							onBlur={() => point()}
							className="d:f fd:c ai:c g:3 px:1 br:xl fs:sm lh:3 fw:500 ta:c c:soft td:none h:c:white fv:os:s fv:ow:1 fv:oo:2 fv:oc:focus/80"
						>
							<b className="p:a l:0 r:0 fw:500 fs:sm @md:fs:md c:label fvn:tn">
								{share.toFixed(1)}%
							</b>
							<i
								aria-hidden="true"
								className="d:none"
								style={{ background: tech.color }}
							/>
							<span data-key className="d:g fs:0 pi:c">
								<Logo
									key={tech.id}
									name={tech.icon}
									label={tech.name}
									className="w:calc(55%) h:calc(55%)"
								/>
							</span>
							<span
								key={tech.id}
								data-name
								className="d:none max-w:100% ow:bw @md:d:b"
							>
								{tech.name}
							</span>
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}
