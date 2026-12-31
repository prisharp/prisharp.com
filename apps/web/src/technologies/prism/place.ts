/**
 * Where text lies on the light in the prism's picture: the floor of the scene
 * it was drawn from, as its camera saw it, for a wide screen and for a phone.
 */
export type Camera = {
	/** The picture's size, which the text is placed in. */
	width: number;
	height: number;
	/** How the camera is turned and tilted, in degrees, and how far it is. */
	turn: number;
	tilt: number;
	away: number;
	/** How many pixels a unit is, and the pixel the camera looks at. */
	unit: number;
	x: number;
	y: number;
	/** How far from the prism the text starts. */
	from: number;
};

export const WIDE_PICTURE: Camera = {
	width: 1600,
	height: 800,
	turn: 19,
	tilt: 43,
	away: 6.2,
	unit: 228,
	x: 184,
	y: 508,
	from: 1.22,
};
export const TALL_PICTURE: Camera = {
	width: 390,
	height: 760,
	turn: 24,
	tilt: 50,
	away: 6.6,
	unit: 97.5,
	x: -50.7,
	y: 395,
	from: 1,
};

type Three = [number, number, number];
const DEGREE = Math.PI / 180;
/** The way the light leaves the prism, and where. */
const OUT = [Math.cos(30 * DEGREE), Math.sin(30 * DEGREE)];
const START = [0.716 - OUT[0] * 0.22, -OUT[1] * 0.22];
/** The size the text is laid at before it is put in place. */
export const TEXT_SIZE = 100;

const dot = (a: Three, b: Three) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** The floor as the camera sees it: its start, along the light, and across it. */
function floorOf({ turn, tilt, away, unit, x, y }: Camera) {
	const [a, b] = [turn * DEGREE, tilt * DEGREE];
	const right: Three = [Math.cos(a), 0, Math.sin(a)];
	const ahead: Three = [
		Math.sin(a) * Math.cos(b),
		-Math.sin(b),
		-Math.cos(a) * Math.cos(b),
	];
	const up: Three = [
		Math.sin(a) * Math.sin(b),
		Math.cos(b),
		-Math.cos(a) * Math.sin(b),
	];
	const size = away * unit;
	const seen = (point: Three): Three => {
		const depth = dot(point, ahead);
		return [
			x * depth + dot(point, right) * size,
			y * depth - dot(point, up) * size,
			depth,
		];
	};
	return {
		start: seen([
			START[0] + ahead[0] * away,
			-0.2 + ahead[1] * away,
			START[1] + ahead[2] * away,
		]),
		along: seen([OUT[0], 0, OUT[1]]),
		across: seen([-OUT[1], 0, OUT[0]]),
	};
}

/** The transform that puts text of this size there on the floor, along these. */
function laid(
	[x, y, depth]: Three,
	along: number[],
	across: number[],
	size: number,
) {
	const part = (value: number) => ((value / depth) * size) / TEXT_SIZE;
	const columns = [along.map(part), across.map(part)].map(([a, b, c]) => [
		a,
		b,
		0,
		c,
	]);
	return `matrix3d(${[...columns.flat(), 0, 0, 1, 0, x / depth, y / depth, 0, 1].join()})`;
}

/** What each line needs to lie on the light, for a box this many pixels wide. */
export function placed(camera: Camera, lines: string[], shown: number) {
	const { start, along, across } = floorOf(camera);
	const at = (far: number, aside: number) =>
		start.map(
			(value, axis) => value + along[axis] * far + across[axis] * aside,
		) as Three;
	// as large as the first line can be and still end inside the box
	let far = camera.from;
	while (far < 9 && at(far, 0)[0] / at(far, 0)[2] < shown * 0.93) far += 0.05;
	const main = Math.min((far - camera.from) / (lines[0].length * 0.6), 0.46);
	// the first in the middle of the light, and the others beside it
	return lines.map((_, index) => {
		const row = [0, -1, 1][index];
		const size = row ? Math.min(main, 0.34) : main;
		const [x, y, depth] = at(
			camera.from + (row ? 0.25 : 0),
			row * (main * 0.5 + size * 0.75 + 0.16) - size * 0.5,
		);
		return laid([x, y, depth], along, across, size);
	});
}

/**
 * What each line needs to lie on its own ray of a light that opens this many
 * degrees to each side. Each ends near the box's right edge, or its top, and is
 * as large as its part of the light has room for.
 */
export function fanned(
	camera: Camera,
	lines: string[],
	angle: number,
	box: { right: number; top: number },
) {
	const { start, along, across } = floorOf(camera);
	const opens = Math.tan(angle * DEGREE);
	const share = (2 * opens) / lines.length;
	return lines.map((line, index) => {
		const slope = opens * ((2 * index + 1) / lines.length - 1);
		const long = Math.hypot(1, slope);
		const ray = along.map(
			(value, axis) => (value + across[axis] * slope) / long,
		);
		const side = across.map(
			(value, axis) => (value - along[axis] * slope) / long,
		);
		const at = (far: number, aside = 0) =>
			start.map(
				(value, axis) => value + ray[axis] * far + side[axis] * aside,
			) as Three;
		const inside = ([x, y, depth]: Three) =>
			x / depth < box.right && y / depth > box.top;
		let far = camera.from;
		while (far < 9 && inside(at(far, -0.12))) far += 0.05;
		// the light is narrowest where the line starts
		const room = share * 0.62;
		const wide = line.length * 0.6;
		const size = Math.min(
			(room * far) / (1 + room * wide),
			(far - camera.from) / wide,
			0.36,
		);
		return laid(at(far - wide * size, size * -0.5), ray, side, size);
	});
}
