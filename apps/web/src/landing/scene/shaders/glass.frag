out vec4 o;
uniform vec4 BX;
uniform int AA;
const vec3 N[5] = vec3[5](vec3(-.8660254, 0, -.5), vec3(.8660254, 0, -.5), vec3(0, 0, 1),
													vec3(0, 1, 0), vec3(0, -1, 0));
const float D[5] = float[5](.62, .62, .62, .44, .004);
float box(vec2 p, vec2 c, vec2 h, float s) {
	vec2 d = abs(p - c) - h;
	return smoothstep(s, -s, max(d.x, d.y));
}
// a dark photo studio around the table, turned with the camera so the glass always has
// its lights
vec3 studio(vec3 d) {
	float x = dot(d, RT), z = -dot(d, normalize(vec3(FW.x, 0, FW.z)));
	vec2 u = vec2(atan(x, z), d.y);
	vec3 c = mix(vec3(.014, .017, .028), vec3(.10, .12, .19), smoothstep(-.2, 1., d.y));
	c += vec3(3.4, 3.5, 3.8) * box(u, vec2(-1.25, .30), vec2(.26, .46), .10) +
			 vec3(2.6, 2.9, 3.6) * box(u, vec2(1.45, .28), vec2(.16, .5), .08);
	c += vec3(1.25, 1.32, 1.6) *
					 box(vec2(abs(u.x), u.y), vec2(3.3, .52), vec2(.62, .13), .16) +
			 vec3(1.9, 2., 2.3) * box(u, vec2(-.2, .62), vec2(.8, .12), .12) +
			 vec3(.8, .85, 1.1) * box(u, vec2(-2.45, .3), vec2(.10, .34), .05);
	return c;
}
vec3 seen(vec3 x, vec3 d) {
	if (d.y < -.01) {
		vec2 q = (x - d * (x.y / d.y)).xz;
		return floorAt(q);
	}
	return studio(d);
}
vec3 facet(int i, vec3 x) {
	vec3 n = N[i];
	for (int j = 0; j < 4; j++) {
		if (j == i) continue;
		float e = D[j] - dot(N[j], x);
		if (e < .02) n = normalize(mix(n, normalize(N[i] + N[j]), smoothstep(.02, .005, e)));
	}
	return n;
}
float fres(float c, float n) {
	float f = (n - 1.) / (n + 1.);
	f *= f;
	return f + (1. - f) * pow(1. - clamp(c, 0., 1.), 5.);
}
bool enter(vec3 x, vec3 d, out float t, out int id) {
	float a = -1e9, b = 1e9;
	id = 0;
	for (int i = 0; i < 5; i++) {
		float k = dot(N[i], d), e = D[i] - dot(N[i], x);
		if (k < 0.) {
			float u = e / k;
			if (u > a) {
				a = u;
				id = i;
			}
		} else if (k > 0.)
			b = min(b, e / k);
		else if (e < 0.)
			return false;
	}
	t = a;
	return a < b && a > 0.;
}
vec4 trace(vec3 ro, vec3 rd, float j) {
	float t;
	int id;
	if (!enter(ro, rd, t,
						 id)) {	 // the floor is polished: a faint, fading reflection of the glass
		if (rd.y >= 0.) return vec4(0);
		vec3 x = ro - rd * (ro.y / rd.y), d = vec3(rd.x, -rd.y, rd.z);
		if (!enter(x + vec3(0, 1e-3, 0), d, t, id)) return vec4(0);
		float y = t * d.y;
		vec3 n = N[id];
		return vec4((studio(reflect(d, n)) * fres(-dot(d, n), 1.5) + vec3(.012, .014, .022)) *
										.5 * exp(-y * 2.6) * pow(smoothstep(.44, 0., y), 1.5),
								0);
	}
	vec3 x = ro + rd * t, n = facet(id, x);
#ifdef WHITE
	// the glass goes a hair under the floor, which draws a broken line in the dark
	if (x.y < 0.) return vec4(0);
#endif
	float F = fres(-dot(n, rd), 1.52);
	vec3 col = F * studio(reflect(rd, n));
	for (int k = 0; k < 3; k++) {
		float ior = 1.475 + (float(k) + j) * .028;
		vec3 d = refract(rd, n, 1. / ior), y = x;
		float thr = 1. - F, got = 0.;
		for (int b = 0; b < 5; b++) {
			float m = 1e9;
			int w = 0;
			for (int i = 0; i < 5; i++) {
				float q = dot(N[i], d);
				if (q > 1e-5) {
					float u = (D[i] - dot(N[i], y)) / q;
					if (u < m) {
						m = u;
						w = i;
					}
				}
			}
			m = max(m, 0.);
			y += d * m;
			thr *= exp(-m * (k == 1 ? .05 : k == 0 ? .10 : .065));
			vec3 g = N[w];
			if (w == 4) {
				got += thr * .9 * floorAt(y.xz)[k];
				thr *= .10;
				d = reflect(d, N[4]);
				y.y = 1e-4;
			} else {
				vec3 z = refract(d, -g, ior);
				float f = 1.;
				if (dot(z, z) > 0.) {
					f = fres(dot(z, g), ior);
					got += thr * (1. - f) * seen(y, z)[k];
				}
				thr *= f;
				d = reflect(d, -g);
				if (dot(d, N[w]) > -1e-4) d = reflect(d, N[w]);
				y -= N[w] * 1e-4;
			}
			if (thr < .03) break;
		}
		col[k] += got;
	}
	return vec4(col, 1);
}
vec3 tone(vec3 c) {
	float m = max(c.r, max(c.g, c.b)),
				t = m < .6 ? m : .6 + .4 * (1. - exp(-(m - .6) * 1.9));
	c *= t / max(m, 1e-4);
	return mix(c, vec3(t), smoothstep(1.3, 3.6, m) * .7);
}
void main() {
	vec4 s = vec4(0);
	vec2 b = vec2(BX.x + gl_FragCoord.x, BX.y + BX.w - gl_FragCoord.y);
	for (int i = 0; i < AA; i++) {
		vec2 q = fract(vec2(.5) + float(i) * vec2(.7548777, .5698403)) - .5;
		vec3 ro, rd;
		ray(b + q, ro, rd);
		vec4 c = trace(ro, rd, fract(.5 + float(i) * .618));
		s += vec4(pow(tone(c.rgb), vec3(1. / 2.2)), c.a);
	}
	o = s / float(AA);
}
