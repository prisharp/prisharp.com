/** A linked program, with the place of each of its uniforms by name. */
export type Program = {
	program: WebGLProgram;
	at: Record<string, WebGLUniformLocation | null>;
};

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
	const shader = gl.createShader(type) as WebGLShader;
	gl.shaderSource(shader, `#version 300 es\n${source}`);
	gl.compileShader(shader);
	if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
		throw new Error(gl.getShaderInfoLog(shader) ?? "A shader didn't compile");
	}
	return shader;
}

export function link(
	gl: WebGL2RenderingContext,
	vertex: string,
	fragment: string,
): Program {
	const program = gl.createProgram();
	gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertex));
	gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragment));
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
		throw new Error(gl.getProgramInfoLog(program) ?? "A program didn't link");
	}
	const at: Program["at"] = {};
	const count: number = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
	for (let index = 0; index < count; index += 1) {
		const name = gl.getActiveUniform(program, index)?.name;
		if (name) at[name] = gl.getUniformLocation(program, name);
	}
	return { program, at };
}

export function texture(
	gl: WebGL2RenderingContext,
	{ mipmaps = false, repeat = false } = {},
) {
	const made = gl.createTexture();
	const wrap = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
	const small = mipmaps ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR;
	gl.bindTexture(gl.TEXTURE_2D, made);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, small);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
	return made;
}

/** Puts a drawing in a texture that stays sharp when it lies at an angle. */
export function upload(
	gl: WebGL2RenderingContext,
	into: WebGLTexture,
	drawing: HTMLCanvasElement,
) {
	gl.bindTexture(gl.TEXTURE_2D, into);
	gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, drawing);
	gl.generateMipmap(gl.TEXTURE_2D);
	const sharp = gl.getExtension("EXT_texture_filter_anisotropic");
	if (sharp) {
		gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8);
	}
}
