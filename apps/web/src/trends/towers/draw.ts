import { link } from "@/gl";
import SCREEN_VERT from "@/screen.vert?raw";
import { parts } from "@/technologies/colors";
import FRAG from "./towers.frag?raw";

/** The most towers it draws. */
export const MOST = 12;
/** The room under the towers, for the floor, in CSS pixels. */
export const FLOOR = 84;

export type Tower = {
	/** Its color, as `glow` gives it. */
	light: number[];
	/** In CSS pixels. */
	height: number;
	/** 1 as it is, less for one that is dimmed, more for the one pointed at. */
	lit: number;
};

/** A color as light, with a dark one raised so its tower is seen. */
export function glow(color: string) {
	const light = parts(color).map((part) => part ** 1.6);
	const most = Math.max(...light);
	return light.map((part) => part * (most < 0.35 ? 0.35 / most : 1));
}

/** Draws towers of glass, one every `unit` CSS pixels, `density` times as sharp. */
export function towers(canvas: HTMLCanvasElement) {
	const gl = canvas.getContext("webgl2", {
		antialias: false,
		preserveDrawingBuffer: true,
	});
	if (!gl) return undefined;
	const { program, at } = link(gl, SCREEN_VERT, FRAG);
	gl.useProgram(program);
	return (list: Tower[], unit: number, density: number) => {
		const width = Math.round(canvas.clientWidth * density);
		const height = Math.round(canvas.clientHeight * density);
		if (canvas.width !== width) canvas.width = width;
		if (canvas.height !== height) canvas.height = height;
		const places = new Float32Array(MOST * 4);
		const colors = new Float32Array(MOST * 4);
		for (const [index, tower] of list.entries()) {
			places.set(
				[
					index - (list.length - 1) / 2,
					Math.max(0.001, tower.height / unit),
					0.27,
					// no two neighbors stand the same way
					(index % 2 ? -1 : 1) * (0.5 + 0.13 * ((index * 5) % 3)),
				],
				index * 4,
			);
			colors.set([...tower.light, tower.lit], index * 4);
		}
		gl.viewport(0, 0, canvas.width, canvas.height);
		gl.uniform2f(at.R, canvas.width, canvas.height);
		gl.uniform1f(at.S, unit * density);
		gl.uniform1f(at.B, FLOOR * density);
		gl.uniform1f(at.E, 0.95);
		gl.uniform1i(at.N, list.length);
		gl.uniform4fv(at["T[0]"], places);
		gl.uniform4fv(at["C[0]"], colors);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
	};
}

/** Waits for what was drawn, to tell how long it took. */
export function finish(canvas: HTMLCanvasElement) {
	const gl = canvas.getContext("webgl2");
	gl?.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
}
