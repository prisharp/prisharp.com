precision highp float;
uniform sampler2D D;
uniform vec2 R;
uniform vec4 B;
uniform float T, K;
uniform vec3 C1, C2;
out vec4 o;
float h(float n) {
	return fract(sin(n * 127.1) * 43758.5453);
}
float n1(float x) {
	float i = floor(x), f = fract(x);
	f = f * f * (3. - 2. * f);
	return mix(h(i), h(i + 1.), f);
}
void main() {
	vec2 f = vec2(gl_FragCoord.x, R.y - gl_FragCoord.y);
	float x = (f.x - B.x) / (B.z - B.x);
	if (x < 0. || x > 1.) {
		o = vec4(0);
		return;
	}
	vec2 d = texture(D, vec2(x * (511. / 512.) + .5 / 512., .5)).rg;
	float base = B.w, span = B.w - B.y;
	vec2 y = base - d * span;
	// rays: the same light, denser here and thinner there, moving as slowly as the mist
	float q = x * span / ((R.y)) * 9.,
				rays = .62 + .3 * n1(q * 2.2 + T * .10) + .3 * n1(q * .9 - T * .05);
	float lead = smoothstep(-.035, .035, d.r - d.g);
	vec3 c = vec3(0);
	float a = 0.;
	for (int i = 0; i < 2; i++) {
		float t = (f.y - y[i]) / (base - y[i]);
		if (t < 0. || t > 1.) continue;
		float w = i == 0 ? lead : 1. - lead;
		float g = (pow(1. - t, 2.6) * .62 + exp(-t * 9.) * .5) * rays * mix(.16, 1., w);
		vec3 k = i == 0 ? C1 : C2;
		c += k * g;
		a += g * .5;
	}
	// it fades in at the left, and out before the end, so it has no edge there
	float e = smoothstep(K, K - .05, x) * smoothstep(0., .025, x) * smoothstep(1., .9, x);
	c *= e;
	a *= e;
	float m = max(c.r, max(c.g, c.b));
	if (m > 1.) c /= m;
	o = vec4(c * .82 + (h(f.x + f.y * 57.) - .5) / 160. * step(.001, a), clamp(a, 0., .7));
}
