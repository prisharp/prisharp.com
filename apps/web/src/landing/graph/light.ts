import { link } from "../scene/gl";
import SCREEN_VERT from "../scene/shaders/screen.vert?raw";
import { SAMPLES } from "./curve";
import LIGHT_FRAG from "./light.frag?raw";

/** The light that falls from two curves, brighter under the higher one. */
export function light(
	canvas: HTMLCanvasElement,
	/** Each curve, from 0 at the bottom to 1 at the top, with its light's color. */
	curves: { heights: number[]; color: [number, number, number] }[],
) {
	const gl = canvas.getContext("webgl2", { antialias: false });
	if (!gl) return undefined;
	const { program, at } = link(gl, SCREEN_VERT, LIGHT_FRAG);
	const heights = new Float32Array(SAMPLES * 2);
	for (let sample = 0; sample < SAMPLES; sample += 1) {
		heights[sample * 2] = curves[0].heights[sample];
		heights[sample * 2 + 1] = curves[1].heights[sample];
	}
	gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
	for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) {
		gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
	}
	for (const size of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) {
		gl.texParameteri(gl.TEXTURE_2D, size, gl.LINEAR);
	}
	// half floats, so the light starts exactly on the line
	gl.texImage2D(
		gl.TEXTURE_2D,
		0,
		gl.RG16F,
		SAMPLES,
		1,
		0,
		gl.RG,
		gl.FLOAT,
		heights,
	);
	gl.useProgram(program);
	gl.uniform3f(at.C1, ...curves[0].color);
	gl.uniform3f(at.C2, ...curves[1].color);

	return (
		/** The plot's left, top, right and bottom, in the canvas's own pixels. */
		box: [number, number, number, number],
		/** How much of the curves is drawn, from 0 to 1, and the time in seconds. */
		progress: number,
		time: number,
	) => {
		gl.viewport(0, 0, canvas.width, canvas.height);
		gl.uniform2f(at.R, canvas.width, canvas.height);
		gl.uniform4f(at.B, ...box);
		gl.uniform1f(at.T, time);
		gl.uniform1f(at.K, progress * 1.06);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
	};
}
