import {
	type KeyboardEvent,
	type PointerEvent,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { Logo } from "@/components/logo";
import { clamp, isCalm, WIDE } from "@/math";
import { apart, parts } from "@/technologies/colors";
import { listOf } from "@/technologies/words";
import { curve, SAMPLES } from "./curve";
import { light } from "./light";
import { around, placeOf } from "./places";

/** How long the lines take to draw, in milliseconds. */
const DRAWN = 1800;

/** A technology of the graph. */
export type Line = {
	id: string;
	name: string;
	/** Its logo's file name. */
	icon: string;
	/** The address its logo opens. */
	path: string;
	color: string;
	/** Its share of the sites around each place on the list, in percent. */
	values: number[];
};

type Drawn = Omit<Line, "color"> & {
	points: number[];
	/** None on the ones that stay gray behind the others. */
	color?: string;
};
type Size = { width: number; height: number };

const percent = (value: number) => `${value.toFixed(1)}%`;

/** Where things are in a graph of this size. */
function layout({ width, height }: Size, lines: Drawn[]) {
	const phone = width < WIDE - 168;
	const room = phone
		? { left: 40, right: 56, top: 20, bottom: 44 }
		: { left: 52, right: 172, top: 20, bottom: 46 };
	const last = lines[0].values.length - 1;
	const top = Math.max(1, ...lines.flatMap((line) => line.values)) * 1.1;
	const step = [0.2, 0.5, 1, 2, 5, 10].find((one) => top / one <= 3.6) ?? 20;
	const scale = Array.from({ length: Math.ceil(top / step) }, (_, at) =>
		Number((at * step).toFixed(1)),
	);
	const x = (part: number) =>
		room.left + part * (width - room.left - room.right);
	const y = (value: number) =>
		room.top + (1 - value / top) * (height - room.top - room.bottom);
	const half = (color: unknown) =>
		color ? (phone ? 20 : 25) : phone ? 16 : 20;
	const gap = phone ? 4 : 7;
	// the logos the lines end in make room for each other
	const ends = lines
		.map((line) => ({
			id: line.id,
			color: line.color,
			half: half(line.color),
			y: y(line.points[SAMPLES - 1]),
		}))
		.sort((a, b) => a.y - b.y);
	for (let pass = 0; pass < 90; pass += 1) {
		for (let at = 1; at < ends.length; at += 1) {
			const above = ends[at - 1];
			const below = ends[at];
			const over = above.half + below.half + gap - (below.y - above.y);
			if (over <= 0) continue;
			const share = above.color ? 0.1 : 0.5;
			above.y -= over * share;
			below.y += over * (1 - share);
		}
	}
	// and stay inside the graph
	let floor = height - 4;
	for (const end of ends.toReversed()) {
		end.y = Math.min(end.y, floor - end.half);
		floor = end.y - end.half - gap;
	}
	const middle = phone || width < 900 ? [5000] : [3000, 5000, 7000];
	return { phone, room, last, top, scale, x, y, ends, middle };
}

const pathOf = (points: number[], { x, y }: ReturnType<typeof layout>) =>
	points
		.map(
			(value, at) =>
				`${at ? "L" : "M"}${x(at / (SAMPLES - 1)).toFixed(1)} ${y(value).toFixed(1)}`,
		)
		.join("");

const stroke = (line: Drawn) => ({
	"data-line": line.color ? "main" : "",
	stroke: line.color,
});

/** What a point of the graph says, most used first. */
function Values({ lines, at }: { lines: Drawn[]; at: number }) {
	return (
		<>
			<p className="m:0 mb:1 fs:sm">Places {around(at)}</p>
			{[...lines]
				.sort((a, b) => b.values[at] - a.values[at])
				.map((line) => (
					<p key={line.id} className="d:f ai:c g:3 m:0 lh:6 c:soft">
						<Logo name={line.icon} label={line.name} className="w:4 h:4" />
						<b className="min-w:12 fw:500 c:label fvn:tn">
							{percent(line.values[at])}
						</b>
						{line.name}
					</p>
				))}
		</>
	);
}

/**
 * The share of sites that use each technology, by how popular the sites are:
 * the one graph of the site. The first of its lines are in color, with light
 * falling from them, and the others stay gray behind them.
 */
export function Graph({
	lines: given,
	lit = 2,
	className = "h:83 @md:h:110",
}: {
	/** The same list from one render to the next, or it draws itself again. */
	lines: Line[];
	/** How many of the first are in color. */
	lit?: number;
	/** Its height. */
	className?: string;
}) {
	const lines = useMemo<Drawn[]>(
		() =>
			given.map((line, at) => ({
				...line,
				points: curve(line.values),
				color:
					at >= lit
						? undefined
						: at === 0
							? line.color
							: apart(given[0].color, line.color),
			})),
		[given, lit],
	);
	const box = useRef<HTMLDivElement>(null);
	const canvas = useRef<HTMLCanvasElement>(null);
	const reveal = useRef<SVGRectElement>(null);
	const ends = useRef<Record<string, HTMLElement | null>>({});
	const joints = useRef<Record<string, SVGPathElement | null>>({});
	const tip = useRef<HTMLDivElement>(null);
	const [size, setSize] = useState<Size>();
	const [at, setAt] = useState<number>();
	const progress = useRef(0);
	const paint = useRef<(time?: number) => void>(undefined);
	const fall = useRef<ReturnType<typeof light>>(undefined);
	const start = useRef<() => void>(undefined);
	const plot = useMemo(() => size && layout(size, lines), [size, lines]);

	useEffect(() => {
		const element = box.current;
		if (!element) return;
		const watch = new ResizeObserver(() =>
			setSize({ width: element.clientWidth, height: element.clientHeight }),
		);
		watch.observe(element);
		return () => watch.disconnect();
	}, []);

	// other lines draw themselves from the start
	useEffect(() => {
		progress.current = isCalm() ? 1 : 0;
		setAt(undefined);
		start.current?.();
	}, [lines]);

	// everything that moves as the lines draw, placed for a graph of this size
	const clock = useRef(4);
	useEffect(() => {
		const drawing = canvas.current;
		if (!size || !plot || !drawing) return;
		const density = Math.min(devicePixelRatio || 1, 1.5);
		drawing.width = Math.round(size.width * density);
		drawing.height = Math.round(size.height * density);
		const { x, y, phone, top } = plot;
		const gap = phone ? 10 : 22;
		let done = false;
		const lightUp = () =>
			fall.current?.set(
				lines
					.filter((line) => line.color)
					.slice(0, 2)
					.map((line) => ({
						heights: line.points.map((value) => value / top),
						color: parts(line.color as string),
					})),
			);
		lightUp();
		paint.current = (time) => {
			// a new light has none of the curves yet
			if (time === undefined) lightUp();
			const part = progress.current;
			const drawn = part < 1 ? 1 - (1 - part) ** 2.2 : 1;
			fall.current?.draw(
				[x(0) * density, y(top) * density, x(1) * density, y(0) * density],
				drawn,
				time ?? clock.current,
			);
			if (done) return;
			done = part >= 1;
			reveal.current?.setAttribute("width", `${(x(1) - x(0)) * drawn + 8}`);
			const sample = Math.round(drawn * (SAMPLES - 1));
			// at the end each logo leaves its line for the room it has
			const leaves = clamp((drawn - 0.86) / 0.14);
			for (const end of plot.ends) {
				const line = lines.find(({ id }) => id === end.id);
				const element = ends.current[end.id];
				if (!line || !element) continue;
				const on = y(line.points[sample]);
				const to = on + (end.y - on) * leaves * leaves;
				const from = x(drawn);
				const far = gap * leaves;
				const left = from - end.half + (end.half + far) * leaves;
				element.style.transform = `translate(${left}px, ${to - end.half}px)`;
				element.style.setProperty("--named", `${leaves}`);
				joints.current[end.id]?.setAttribute(
					"d",
					leaves
						? `M${from} ${on}C${from + far * 0.55} ${on} ${from + far * 0.45} ${to} ${from + far + 2} ${to}`
						: "",
				);
			}
		};
		paint.current();
	}, [size, plot, lines]);

	// the light keeps moving while the graph is on screen
	useEffect(() => {
		const element = box.current;
		const drawing = canvas.current;
		if (!element || !drawing) return;
		const calm = isCalm();
		const setUp = () => {
			try {
				fall.current = light(drawing);
			} catch (error) {
				console.warn("The graph's light isn't drawn:", error);
			}
		};
		setUp();
		paint.current?.();
		let on = false;
		let frame = 0;
		let last = 0;
		const loop = (time: number) => {
			frame = 0;
			if (!on || document.hidden) {
				last = 0;
				return;
			}
			const passed = Math.min(50, last ? time - last : 16);
			last = time;
			clock.current += passed / 1000;
			progress.current = Math.min(1, progress.current + passed / DRAWN);
			paint.current?.(clock.current);
			frame = requestAnimationFrame(loop);
		};
		const go = () => {
			if (on && !calm && !frame) frame = requestAnimationFrame(loop);
		};
		start.current = go;
		const stopped = new AbortController();
		const { signal } = stopped;
		drawing.addEventListener(
			"webglcontextlost",
			(event) => {
				event.preventDefault();
				fall.current = undefined;
			},
			{ signal },
		);
		drawing.addEventListener(
			"webglcontextrestored",
			() => {
				setUp();
				paint.current?.();
			},
			{ signal },
		);
		document.addEventListener("visibilitychange", go, { signal });
		const watch = new IntersectionObserver(
			([entry]) => {
				on = entry.isIntersecting;
				go();
			},
			{ threshold: 0.2 },
		);
		watch.observe(element);
		return () => {
			stopped.abort();
			watch.disconnect();
			cancelAnimationFrame(frame);
		};
	}, []);

	// beside the point it speaks of, on the side with room
	useEffect(() => {
		const element = tip.current;
		if (at === undefined || !size || !plot || !element) return;
		const x = plot.x(at / plot.last);
		const over = x + 18 + element.offsetWidth > size.width;
		const left = over ? Math.max(0, x - element.offsetWidth - 18) : x + 18;
		const top = Math.max(0, plot.y(0) - element.offsetHeight - 14);
		element.style.transform = `translate(${left}px, ${top}px)`;
	}, [at, size, plot]);

	const point = (event: PointerEvent) => {
		if (!plot || !box.current || progress.current < 1) return;
		// on a logo at the end, which is a link
		if ((event.target as Element).closest("a")) return setAt(undefined);
		const { left } = box.current.getBoundingClientRect();
		const part = (event.clientX - left - plot.x(0)) / (plot.x(1) - plot.x(0));
		setAt(Math.round(clamp(part) * plot.last));
	};
	const press = (event: KeyboardEvent) => {
		if (!plot) return;
		if (event.key === "Escape") setAt(undefined);
		const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
		if (!step || progress.current < 1) return;
		event.preventDefault();
		setAt((now) =>
			now === undefined
				? step > 0
					? 0
					: plot.last
				: clamp(now + step, 0, plot.last),
		);
	};

	const last = lines[0].values.length - 1;
	// the gray ones first, so the ones in color are drawn over them
	const layers = lines.toReversed();
	return (
		<div
			ref={box}
			data-graph
			className={`p:r ${className}`}
			onPointerMove={point}
			onPointerDown={point}
			onPointerLeave={() => setAt(undefined)}
		>
			<div
				role="img"
				aria-label={`Line graph of the share of sites that use ${listOf(lines.map((line) => line.name))}, from the most popular sites to the less popular ones.`}
				// oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- the arrow keys read its points
				tabIndex={0}
				onKeyDown={press}
				onBlur={() => setAt(undefined)}
				className="p:a i:0 fv:os:s fv:ow:2 fv:oo:4 fv:oc:label"
			>
				<canvas
					ref={canvas}
					aria-hidden="true"
					className="p:a t:0 l:0 w:100% h:100%"
				/>
				{size && plot && (
					<svg
						aria-hidden="true"
						viewBox={`0 0 ${size.width} ${size.height}`}
						className="p:a t:0 l:0 w:100% h:100% o:v"
					>
						{plot.scale.map((value) => (
							<g key={value}>
								<path
									d={`M${plot.x(0)} ${plot.y(value)}H${plot.x(1)}`}
									stroke="#fff"
									strokeOpacity={value ? 0.07 : 0.22}
								/>
								<text
									x={plot.x(0) - (plot.phone ? 8 : 12)}
									y={plot.y(value) + 4}
									textAnchor="end"
								>
									{value}%
								</text>
							</g>
						))}
						<text x={plot.x(0)} y={size.height - 14}>
							Most popular{plot.phone ? "" : " sites"}
						</text>
						{plot.middle.map((place) => (
							<text
								key={place}
								x={plot.x(
									(place - placeOf(0)) / (placeOf(plot.last) - placeOf(0)),
								)}
								y={size.height - 14}
								textAnchor="middle"
							>
								{plot.phone ? "" : "Place "}
								{place.toLocaleString("en")}
							</text>
						))}
						<text x={plot.x(1)} y={size.height - 14} textAnchor="end">
							Less popular
						</text>
						<clipPath id="drawn">
							<rect
								ref={reveal}
								x={plot.x(0) - 4}
								y={0}
								width={0}
								height={size.height}
							/>
						</clipPath>
						<g clipPath="url(#drawn)">
							{layers.map((line) => (
								<path
									key={line.id}
									d={pathOf(line.points, plot)}
									{...stroke(line)}
								/>
							))}
						</g>
						{layers.map((line) => (
							<path
								key={line.id}
								ref={(element) => {
									joints.current[line.id] = element;
								}}
								{...stroke(line)}
							/>
						))}
						{at !== undefined && (
							<>
								<path
									d={`M${plot.x(at / plot.last)} ${plot.room.top}V${plot.y(0)}`}
									stroke="#fff"
									strokeOpacity={0.4}
								/>
								{layers.map((line) => (
									<circle
										key={line.id}
										cx={plot.x(at / plot.last)}
										cy={plot.y(line.values[at])}
										r={4.5}
										data-point
										fill={line.color ?? "#8d94a6"}
									/>
								))}
							</>
						)}
					</svg>
				)}
			</div>
			{lines.map((line) => (
				<a
					key={line.id}
					href={line.path}
					aria-label={line.name}
					ref={(element) => {
						ends.current[line.id] = element;
					}}
					data-end={line.color ? "main" : ""}
					className={`p:a t:0 l:0 d:f ai:c g:3 td:none br:xl h:c:white fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus ${line.color ? "c:label" : "c:soft"} ${size ? "" : "o:0"}`}
				>
					<span data-key className="d:g fs:0 pi:c">
						<Logo
							name={line.icon}
							label={line.name}
							className="w:calc(55%) h:calc(55%)"
						/>
					</span>
					{!plot?.phone && (
						<span data-end-name className="max-w:27 fs:md lh:2 fw:500">
							{line.name}
						</span>
					)}
				</a>
			))}
			{at !== undefined && (
				<div
					ref={tip}
					className="p:a t:0 l:0 zi:10 py:3 px:4 br:xxl bg:well c:hint fs:sm ws:nw pe:none bs-o:pop"
				>
					<Values lines={lines} at={at} />
				</div>
			)}
			<div data-unseen className="p:a w:calc(1px) h:calc(1px) o:h ws:nw">
				<table>
					<caption>Share of sites by popularity</caption>
					<thead>
						<tr>
							<th scope="col">Technology</th>
							{[0, 16, last].map((place) => (
								<th key={place} scope="col">
									Places {around(place)}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{lines.map((line) => (
							<tr key={line.id}>
								<th scope="row">{line.name}</th>
								{[0, 16, last].map((place) => (
									<td key={place}>{percent(line.values[place])}</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
