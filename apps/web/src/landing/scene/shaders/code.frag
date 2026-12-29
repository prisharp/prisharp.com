precision highp float;
uniform sampler2D X;
uniform float CTX, MIX, TK;
uniform vec3 CE;
in vec2 v;
in vec4 k;
out vec4 o;
float h(vec3 p) {
	return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
}
void main() {
	vec2 w = v, gx = dFdx(v), gy = dFdy(v);
	float cx = v.x / CE.x, cl = floor(cx), row = floor((v.y * 1024. - 512.) / 104. + .5),
				sg = step(abs(row), .1) * step(CE.y, cl) * step(cl, CE.y + CE.z - .5);
	float due = mix(.25 + .75 * h(vec3(cl, row, 3.)),
									.30 + .62 * (cl - CE.y) / CE.z + .08 * h(vec3(cl, 1., 9.)), sg);
	if (MIX < due) {
		float z = h(vec3(cl, row, TK));
		float n = sg > .5 ? CE.y + floor(z * CE.z) : cl + floor((z - .5) * 14.);
		w.x = (n + fract(cx)) * CE.x;
	}
	vec2 t = textureGrad(X, w, gx, gy).rg;
	t *= vec2(1. - sg, sg);
	float f = smoothstep(.0, .22, v.x) * smoothstep(1., .55, v.x) *
						smoothstep(.0, .42, v.y) * smoothstep(1., .58, v.y);
	float c = t.r * f * CTX * .27, s = t.g * k.a;
	o = vec4(vec3(.74, .80, .95) * c * (1. - s) + k.rgb * s, c * (1. - s) + s);
}
