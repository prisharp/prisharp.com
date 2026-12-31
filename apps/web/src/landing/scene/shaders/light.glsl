precision highp float;
precision highp sampler2D;
uniform vec2 R, P, DOUT;
uniform float S, CAM, H, T, NB, END, GO, OPEN;
// WHITE: one light with no colors, that weakens on its way and has rays drifting in it
uniform vec3 RT, UP, FW;
uniform sampler2D FAN, NZ;
const vec3 TG = vec3(0., .2, 0.);
const vec2 A = vec2(-.716, 0.), B = vec2(.716, 0.), DIN = vec2(.948, -.319);
vec4 nz(vec2 p) {
	return texture(NZ, p);
}
void ray(vec2 px, out vec3 ro, out vec3 rd) {
	vec2 p = (px - P) / S;
	ro = TG - FW * CAM;
	rd = normalize(RT * p.x - UP * p.y + FW * CAM);
}
// light runs along its own path: in, through the glass and out. One path length for all
// three
#ifdef STILL
float flow(float s, float lane) {
	return 1.;
}
#else
float flow(float s, float lane) {
	float n = nz(vec2(lane, s * .15 - T * .15)).g * .7 +
						nz(vec2(lane * 2.3 + .4, s * .31 - T * .27)).r * .3;
	return mix(.45, 1.55, smoothstep(.27, .73, n));
}
#endif
// the light, lying on the floor: white in, through the glass, colors out
vec3 light(vec2 q, float soft) {
	vec3 c = vec3(0);
	vec2 r = q - A;
	float e = dot(r, DIN), d = abs(r.x * DIN.y - r.y * DIN.x);
	float fl = flow(e, .31),
				w0 = (.034 + .007 * max(-e, 0.)) * (.86 + .14 * fl) + soft * .10,
				w = w0 + soft * .24, z = .05 + soft * .45,
				k = (1. - smoothstep(-z, z, .62 - dot(q, vec2(-.866, -.5)))) * w0 / w * fl *
						(1. - smoothstep(GO - .8, GO, e));
	c += k * vec3(1., .965, .90) *
			 (2.3 * exp(-d * d / (w * w)) + .16 * exp(-d * d / (w * w * 14.)) +
				.03 / (1. + d * d * 9.)) /
			 (1. + .03 * e * e);
	float in_ = step(dot(q, vec2(-.866, -.5)), .62) * step(dot(q, vec2(.866, -.5)), .62),
				u = clamp((q.x + .716) / 1.432, 0., 1.);
	if (soft <= 0.)
		c += in_ * OPEN *
				 vec3(exp(-pow((q.y + .05 * u) / (.05 + .03 * u), 2.)),
							exp(-pow(q.y / (.05 + .03 * u), 2.)),
							exp(-pow((q.y - .06 * u) / (.05 + .03 * u), 2.))) *
				 1.7;
	vec2 o = q - (B - DOUT * .22);
	float a = dot(o, DOUT), l = dot(o, vec2(-DOUT.y, DOUT.x)),
				out_ = smoothstep(.60, .70 + soft * 2.2, dot(q, vec2(.866, -.5)));
	if (a > 0.) {
		float h = a * H + .02, s = l / h, ab = abs(l),
#ifdef WHITE
					sf = .02 + .16 * h + soft * .3;
#else
					sf = .03 + .05 * h + soft * .3;
#endif
		vec3 f = texture(FAN, vec2(clamp(s * .5 + .5, .002, .998), .5)).rgb;
		f *= f;
		f *= mix(1., 1. / max(max(f.r, max(f.g, f.b)), .08), .62);
#ifdef WHITE
		float rays = .38 + 1.5 * smoothstep(.25, .8, nz(vec2(s * .16 + T * .02, a * .008 + .2)).r) *
														 (.55 + .9 * nz(vec2(s * .6 - T * .032, a * .006 + .4)).g);
		float sh = mix(.8, rays, smoothstep(.3, 1.8, a)) * (1. - .45 * s * s);
		float fall = 1.3 / (1. + .045 * a * a) * (1. - smoothstep(END, END + 1.8, a)) * OPEN *
								 out_ * mix(1., flow(a + 1.21, s * NB * .022 + .31), .8 * exp(-a * .4));
#else
		float sh = .62 + .85 * nz(vec2(s * NB * .035 + .3, a * .006)).r *
												 nz(vec2(s * NB * .11, a * .004 + .4)).g * 1.9;
		float fall = 1.75 / (1. + .17 * a + .010 * a * a) *
								 (1. - smoothstep(END, END + 1.8, a)) * OPEN * out_ *
								 flow(a + 1.21, s * NB * .022 + .31);
#endif
		f = mix(f, vec3(1., .97, .93), .75 * exp(-max(a - .2, 0.) * 2.2));
		c += f * fall *
				 (sh * (1. - smoothstep(h - sf, h + sf, ab)) +
					.07 * exp(-max(ab - h, 0.) * 1.5) *
							smoothstep(.6, 3.2, dot(q, vec2(.866, -.5))));
	}
	return c * exp(-dot(q, q) * .0035);
}
vec3 floorAt(vec2 q) {
	float r2 = dot(q, q);
	vec4 n = nz(q * .19);
	float g = .72 + .55 * n.b;
	vec3 b = vec3(.010, .0115, .017) * (1.5 * exp(-r2 * .03) + .30 * exp(-r2 * .004)) * g;
#ifdef WHITE
	return b + light(q, 0.) * (.84 + .2 * n.b);
#else
	return b + light(q, 0.) * (.62 + .5 * n.b);
#endif
}
