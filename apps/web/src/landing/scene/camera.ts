/** How many radians a degree is. */
export const FACING = Math.PI / 180;

export type Vector = [number, number, number];
export const dot = (a: Vector, b: Vector) =>
	a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** Which way is right, forward and up for a camera turned and tilted so. */
export function look(turn: number, tilt: number) {
	const c = Math.cos(turn);
	const s = Math.sin(turn);
	const a = Math.cos(tilt);
	const b = Math.sin(tilt);
	return {
		RT: [c, 0, s] as Vector,
		FW: [s * a, -b, -c * a] as Vector,
		UP: [s * b, a, -c * b] as Vector,
	};
}

/** The way the light leaves the glass, over the floor. */
export const OUT = [Math.cos(30 * FACING), Math.sin(30 * FACING)] as const;
