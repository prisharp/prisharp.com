import {
	type KeyboardEvent,
	type PointerEvent,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { lines, visits } from "virtual:catalog/landing";
import { Logo } from "../logos";
import { clamp, isCalm, WIDE } from "../math";
import { curve, SAMPLES } from "./curve";
import { light } from "./light";

/** The top of the scale, in percent. */
const TOP = 52;
/** How long the lines take to draw, in milliseconds. */
const DRAWN = 2600;

const number = (value: number) => value.toLocaleString("en");
const percent = (value: number) => `${value.toFixed(1)}%`;
const shareAt = (id: string, at: number) => {
	const [, on, of] = lines.find((line) => line.id === id)?.bands[at] ?? [];
	return on === undefined || !of ? 0 : (100 * on) / of;
};

/** The two the graph is about, in color; the others stay gray behind them. */
const COLORS: Record<
	string,
	{ line: string; light: [number, number, number] }
> = {
	jquery: { line: "#2b7de0", light: [0.17, 0.49, 0.95] },
	react: { line: "#38b3d6", light: [0.24, 0.72, 0.87] },
};

const SERIES = lines
	.map(({ id, name, bands }) => {
		const values = bands.map(([, on, of]) => (100 * on) / of);
		return { id, name, values, points: curve(values), color: COLORS[id] };
	})
	// the ones in color last, so they are drawn over the rest
	.sort((a, b) => Number(!!a.color) - Number(!!b.color));
const PLACES = lines[0].bands.map(([place]) => place);
const LAST = PLACES.length - 1;
/** The first and last place a point of the graph counts. */
const around = (at: number) =>
	[PLACES[at] - 499, PLACES[at] + 500].map(number).join(" to ");

const whole = (id: string, at: number) => Math.round(shareAt(id, at));
const SUMMARY = `Line graph of the share of sites using each technology, from the most popular sites to the least. React goes from ${whole("react", 0)} to ${whole("react", LAST)} percent and jQuery from ${whole("jquery", 0)} to ${whole("jquery", LAST)} percent.`;

const MONTH = new Intl.DateTimeFormat("en", {
	month: "long",
	year: "numeric",
	timeZone: "UTC",
}).format(new Date(visits.to));

type Size = { width: number; height: number };

/** Where things are in a graph of this size. */
function layout({ width, height }: Size) {
	const phone = width < WIDE - 68;
	const room = phone
		? { left: 36, right: 54, top: 14, bottom: 46 }
		: { left: 44, right: 168, top: 14, bottom: 46 };
	const x = (part: number) =>
		room.left + part * (width - room.left - room.right);
	const y = (value: number) =>
		room.top + (1 - value / TOP) * (height - room.top - room.bottom);
	const half = (color: unknown) =>
		color ? (phone ? 20 : 27) : phone ? 16 : 21;
	// the logos the lines end in make room for each other
	const ends = SERIES.map((line) => ({
		id: line.id,
		color: line.color,
		half: half(line.color),
		y: y(line.points[SAMPLES - 1]),
	})).sort((a, b) => a.y - b.y);
	for (let pass = 0; pass < 80; pass += 1) {
		for (let at = 1; at < ends.length; at += 1) {
			const above = ends[at - 1];
			const below = ends[at];
			const over =
				above.half + below.half + (phone ? 4 : 7) - (below.y - above.y);
			if (over <= 0) continue;
			const share = above.color ? 0.1 : 0.5;
			above.y -= over * share;
			below.y += over * (1 - share);
		}
	}
	return { phone, room, x, y, ends };
}

const pathOf = (points: number[], { x, y }: ReturnType<typeof layout>) =>
	points
		.map(
			(value, at) =>
				`${at ? "L" : "M"}${x(at / (SAMPLES - 1)).toFixed(1)} ${y(value).toFixed(1)}`,
		)
		.join("");

/** What a point of the graph says, most used first. */
function Values({ at }: { at: number }) {
	return (
		<>
			<p className="m:0 mb:2 fs:sm">Places {around(at)}</p>
			{[...SERIES]
				.sort((a, b) => b.values[at] - a.values[at])
				.map((line) => (
					<p key={line.id} className="d:f ai:c g:2 m:0 lh:5">
						<i
							className="w:3 h:calc(2px) bg:hint"
							style={{ background: line.color?.line }}
						/>
						<b className="min-w:12 fw:500 c:label fvn:tn">
							{percent(line.values[at])}
						</b>
						{line.name}
					</p>
				))}
		</>
	);
}

/** The share of sites that use each technology, by how popular they are. */
export function Graph() {
	const box = useRef<HTMLDivElement>(null);
	const canvas = useRef<HTMLCanvasElement>(null);
	const reveal = useRef<SVGRectElement>(null);
	const ends = useRef<Record<string, HTMLSpanElement | null>>({});
	const joints = useRef<Record<string, SVGPathElement | null>>({});
	const tip = useRef<HTMLDivElement>(null);
	const [size, setSize] = useState<Size>();
	const [at, setAt] = useState<number>();
	const progress = useRef(0);
	const paint = useRef<(time?: number) => void>(undefined);
	const paintLight =
		useRef<
			(
				corners: [number, number, number, number],
				drawn: number,
				time?: number,
			) => void
		>(undefined);
	const plot = useMemo(() => size && layout(size), [size]);

	useEffect(() => {
		const element = box.current;
		if (!element) return;
		const watch = new ResizeObserver(() =>
			setSize({ width: element.clientWidth, height: element.clientHeight }),
		);
		watch.observe(element);
		return () => watch.disconnect();
	}, []);

	// the light keeps moving while the graph is on screen, and the lines draw
	// themselves the first time it is
	useEffect(() => {
		const element = box.current;
		const drawing = canvas.current;
		if (!element || !drawing) return;
		const calm = isCalm();
		if (calm) progress.current = 1;
		let fall: ReturnType<typeof light>;
		const setUp = () => {
			try {
				fall = light(
					drawing,
					["jquery", "react"].map((id) => ({
						heights: curve(PLACES.map((_, place) => shareAt(id, place) / TOP)),
						color: COLORS[id].light,
					})),
				);
			} catch (error) {
				console.warn("The graph's light isn't drawn:", error);
			}
		};
		setUp();
		let on = false;
		let frame = 0;
		let last = 0;
		let clock = 4;
		const loop = (time: number) => {
			frame = 0;
			if (!on || document.hidden) {
				last = 0;
				return;
			}
			const passed = Math.min(50, last ? time - last : 16);
			last = time;
			clock += passed / 1000;
			progress.current = Math.min(1, progress.current + passed / DRAWN);
			paint.current?.(clock);
			frame = requestAnimationFrame(loop);
		};
		const go = () => {
			if (on && !calm && !frame) frame = requestAnimationFrame(loop);
		};
		paintLight.current = (corners, drawn, time = clock) =>
			fall?.(corners, drawn, time);
		paint.current?.();
		const stopped = new AbortController();
		const { signal } = stopped;
		drawing.addEventListener(
			"webglcontextlost",
			(event) => {
				event.preventDefault();
				fall = undefined;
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
			{ threshold: 0.3 },
		);
		watch.observe(element);
		return () => {
			stopped.abort();
			watch.disconnect();
			cancelAnimationFrame(frame);
		};
	}, []);

	// everything that moves as the lines draw, placed for a graph of this size
	useEffect(() => {
		const drawing = canvas.current;
		if (!size || !plot || !drawing) return;
		const density = Math.min(devicePixelRatio || 1, 1.5);
		drawing.width = Math.round(size.width * density);
		drawing.height = Math.round(size.height * density);
		const { x, y, phone } = plot;
		const gap = phone ? 12 : 22;
		let done = false;
		paint.current = (time) => {
			const part = progress.current;
			const drawn = part < 1 ? 1 - (1 - part) ** 2.2 : 1;
			paintLight.current?.(
				[x(0) * density, y(TOP) * density, x(1) * density, y(0) * density],
				drawn,
				time,
			);
			if (done) return;
			done = part >= 1;
			reveal.current?.setAttribute("width", `${(x(1) - x(0)) * drawn + 8}`);
			const sample = Math.round(drawn * (SAMPLES - 1));
			// at the end each logo leaves its line for the room it has
			const leaves = clamp((drawn - 0.86) / 0.14);
			for (const end of plot.ends) {
				const line = SERIES.find(({ id }) => id === end.id);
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
	}, [size, plot]);

	// beside the point it speaks of, on the side with room
	useEffect(() => {
		const element = tip.current;
		if (at === undefined || !size || !plot || !element) return;
		const x = plot.x(at / LAST);
		const over = x + 18 + element.offsetWidth > size.width;
		const left = over ? x - element.offsetWidth - 18 : x + 18;
		const top = Math.max(0, plot.y(0) - element.offsetHeight - 14);
		element.style.transform = `translate(${left}px, ${top}px)`;
	}, [at, size, plot]);

	const point = (event: PointerEvent) => {
		if (!plot || !box.current || progress.current < 1) return;
		const { left } = box.current.getBoundingClientRect();
		const part = (event.clientX - left - plot.x(0)) / (plot.x(1) - plot.x(0));
		setAt(Math.round(clamp(part) * LAST));
	};
	const press = (event: KeyboardEvent) => {
		if (event.key === "Escape") setAt(undefined);
		const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
		if (!step || progress.current < 1) return;
		event.preventDefault();
		setAt((now) =>
			now === undefined ? (step > 0 ? 0 : LAST) : clamp(now + step, 0, LAST),
		);
	};

	return (
		<figure className="m:0">
			<div
				ref={box}
				role="img"
				aria-label={SUMMARY}
				// oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- the arrow keys read its points
				tabIndex={0}
				data-graph
				className="p:r h:95 @md:h:clamp(26rem,64vh,34rem) fv:os:s fv:ow:2 fv:oo:4 fv:oc:label"
				onPointerMove={point}
				onPointerDown={point}
				onPointerLeave={() => setAt(undefined)}
				onBlur={() => setAt(undefined)}
				onKeyDown={press}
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
						{[0, 20, 40].map((value) => (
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
							Most popular sites
						</text>
						{(plot.phone ? [5000] : [3000, 5000, 7000]).map((place) => (
							<text
								key={place}
								x={plot.x((place - PLACES[0]) / (PLACES[LAST] - PLACES[0]))}
								y={size.height - 14}
								textAnchor="middle"
							>
								{plot.phone ? number(place) : `Place ${number(place)}`}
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
							{SERIES.map((line) => (
								<path
									key={line.id}
									d={pathOf(line.points, plot)}
									data-line={line.color ? "main" : ""}
									stroke={line.color?.line}
								/>
							))}
						</g>
						{SERIES.map((line) => (
							<path
								key={line.id}
								ref={(element) => {
									joints.current[line.id] = element;
								}}
								data-line={line.color ? "main" : ""}
								stroke={line.color?.line}
							/>
						))}
						{at !== undefined && (
							<>
								<path
									d={`M${plot.x(at / LAST)} ${plot.room.top}V${plot.y(0)}`}
									stroke="#fff"
									strokeOpacity={0.4}
								/>
								{SERIES.map((line) => (
									<circle
										key={line.id}
										cx={plot.x(at / LAST)}
										cy={plot.y(line.values[at])}
										r={4.5}
										data-point
										fill={line.color?.line ?? "#8d94a6"}
									/>
								))}
							</>
						)}
					</svg>
				)}
				{plot?.ends.map((end) => (
					<span
						key={end.id}
						ref={(element) => {
							ends.current[end.id] = element;
						}}
						data-end={end.color ? "main" : ""}
						className="p:a t:0 l:0 d:f ai:c g:3 pe:none"
					>
						<span data-key className="d:g pi:c">
							<Logo name={end.id} className="w:calc(55%) h:calc(55%)" />
						</span>
						{!plot.phone && (
							<span
								data-end-name
								className={`fw:500 ${end.color ? "fs:lg c:label" : "fs:md c:soft"}`}
							>
								{SERIES.find(({ id }) => id === end.id)?.name}
							</span>
						)}
					</span>
				))}
				{at !== undefined && (
					<div
						ref={tip}
						className="p:a t:0 l:0 zi:10 py:3 px:4 bg:raised c:hint fs:sm ws:nw pe:none"
					>
						<Values at={at} />
					</div>
				)}
			</div>
			<figcaption className="d:f fd:c g:6 mt:6 @md:fd:r @md:jc:sb @md:ai:fe @md:g:12 @md:mt:9">
				<ul className="d:f fw:w cg:7 rg:5 m:0 p:0 sst:none @md:fw:nw @md:cg:10">
					{lines.map((line) => (
						<li key={line.id}>
							<span className="d:f ai:c g:2 c:soft">
								<Logo name={line.id} className="w:4 h:4" />
								{line.name}
							</span>
							<b
								data-figure
								className="d:b mt:1 fw:500 fs:xxl lh:1 c:label fvn:tn"
							>
								{percent((100 * line.count) / visits.opened)}
							</b>
						</li>
					))}
				</ul>
				<p className="m:0 max-w:84 fs:sm lh:5 c:hint">
					Share of all {number(visits.opened)} sites Prisharp visited in {MONTH}
					. Each point on the graph covers 1,000 places on the popularity list.
				</p>
			</figcaption>
			<div className="p:a w:calc(1px) h:calc(1px) o:h ws:nw" data-unseen>
				<table>
					<caption>Share of sites by popularity</caption>
					<thead>
						<tr>
							<th scope="col">Technology</th>
							{[0, 16, LAST].map((place) => (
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
								{[0, 16, LAST].map((place) => (
									<td key={place}>{percent(shareAt(line.id, place))}</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</figure>
	);
}
