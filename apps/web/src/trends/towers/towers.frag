precision highp float;
#define M 12
// the picture, one unit, the floor's height, all in the canvas's pixels, and the eye's
uniform vec2 R;
uniform float S, B, E;
uniform int N;
// each tower's place, height, half width and turn, and its color and how lit it is
uniform vec4 T[M];
uniform vec4 C[M];
out vec4 o;

// a floor's height
const float FH = .135;
// half its width, and how far it turns for each unit it rises
const float HALF = .235, TWIST = .6;

float h1(vec3 p) {
	p = fract(p * vec3(.1031, .1030, .0973));
	p += dot(p, p.yxz + 33.33);
	return fract((p.x + p.y) * p.z);
}
vec3 rot(vec3 v, float a) {
	float c = cos(a), s = sin(a);
	return vec3(c * v.x - s * v.z, v.y, s * v.x + c * v.z);
}

// the nearest tower's box on the way: which, how far, and which side of it
int hit(vec3 e, vec3 d, int skip, float grow, out float t, out vec3 n) {
	t = 1e5;
	int k = -1;
	for (int i = 0; i < M; i++) {
		if (i >= N) break;
		if (i == skip) continue;
		vec4 b = T[i];
		vec3 q = rot(e - vec3(b.x, b.y * .5, 0), b.w), v = rot(d, b.w), m = 1. / v,
				 h = vec3(b.z * grow, b.y * .5 + (grow > 1. ? .01 : 0.), b.z * grow),
				 a = -m * q - abs(m) * h, z = -m * q + abs(m) * h;
		float x = max(max(a.x, a.y), a.z), y = min(min(z.x, z.y), z.z);
		if (x < y && x > .001 && x < t) {
			t = x;
			k = i;
			n = -sign(v) * step(a.yzx, a.xyz) * step(a.zxy, a.xyz);
		}
	}
	return k;
}

// the night around: a glow at the horizon and two tall soft lights
vec3 sky(vec3 r) {
	float a = atan(r.x, -r.z), u = clamp(r.y * 1.2 + .35, 0., 1.);
	vec3 c = mix(vec3(.05, .065, .1), vec3(.012, .015, .024), u);
	c += vec3(.62, .72, .95) *
			 (smoothstep(.34, .0, abs(a + 1.15)) * .75 + smoothstep(.16, .0, abs(a - .95)) * .5) *
			 smoothstep(-.3, .25, r.y + .2);
	return c;
}

// how far to the building, from a point in its own room: a square that turns
// as it rises, with its corners a little round
float sd(vec3 p, float H) {
	vec3 q = abs(rot(p, p.y * TWIST) - vec3(0, H * .5, 0)) - vec3(HALF - .015, H * .5 - .015, HALF - .015);
	float d = length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - .015;
	// the turn makes it look farther than it is
	return max(d * .8, -p.y);
}
bool march(vec3 o, vec3 d, float H, float a, float b, out float t) {
	t = a;
	for (int k = 0; k < 110; k++) {
		float x = sd(o + d * t, H);
		if (x < .0008) return true;
		t += x;
		if (t > b) break;
	}
	return false;
}
vec3 nor(vec3 p, float H) {
	vec2 e = vec2(.0012, -.0012);
	return normalize(e.xyy * sd(p + e.xyy, H) + e.yyx * sd(p + e.yyx, H) +
									 e.yxy * sd(p + e.yxy, H) + e.xxx * sd(p + e.xxx, H));
}
int find(vec3 e, vec3 d, out float t) {
	vec3 n;
	float a;
	int i = hit(e, d, -1, 1.25, a, n);
	if (i < 0) return -1;
	vec4 b = T[i];
	return march(rot(e - vec3(b.x, 0, 0), b.w), rot(d, b.w), b.y, a, a + 1.6, t) ? i : -1;
}

// what a pane shows of the others
vec3 around(vec3 p, vec3 r, int i) {
	vec3 e = sky(r), m;
	float t;
	int j = hit(p, r, i, 1., t, m);
	if (j >= 0) {
		float y = (T[j].y - (p + r * t).y) / FH;
		e = C[j].rgb * (.32 + .3 * step(.4, h1(vec3(floor(y), float(j), 3.)))) *
				smoothstep(0., .25, fract(y));
	}
	return e;
}

vec3 face(int i, vec3 p, vec3 d, float px, bool far) {
	vec4 b = T[i];
	vec3 k = C[i].rgb, q = rot(p - vec3(b.x, 0, 0), b.w), v = rot(d, b.w), n = nor(q, b.y),
			 wn = rot(n, -b.w), z = rot(q, q.y * TWIST), m = rot(n, q.y * TWIST), col;
	float dn = max(.05, -dot(v, n)), y = b.y - q.y, w = max(px, .004), dim = .16 + .84 * C[i].a;
	if (n.y > .7) return (k * .10 + .03 + sky(vec3(0, 1, 0))) * dim;
	// behind each pane a room, with its light on the ceiling
	const float pw = .10;
	bool side = abs(m.x) > abs(m.z);
	float id = float(i) * 7. + (side ? 3. : 0.);
	float u = (side ? z.z : z.x) + .25;
	vec2 g = vec2(u / pw, y / FH), c = floor(g), f = fract(g);
	float up = v.y > 0. ? f.y * FH / max(v.y, 1e-3) : (1. - f.y) * FH / max(-v.y, 1e-3);
	bool ceiling = up < .16 / dn;
	float who = h1(vec3(floor(c.x / 2.), c.y, id)),
				lit = .34 + .66 * smoothstep(.45, 1., who) * (.7 + .3 * h1(vec3(c, id + 9.))),
				hall = .55 + .45 * smoothstep(0., 1., q.y / max(b.y, .01));
	vec3 room = k * (ceiling ? (v.y > 0. ? 1.5 : .35) : .55 * (.55 + .6 * (1. - f.y))) *
							(lit * 1.05 + .10) * hall;
	room += vec3(1., .93, .82) * smoothstep(.9, 1., who) * .28 * (ceiling ? 1.4 : .7);
	// each pane hangs a little off true, so the reflections break from one to the next
	vec3 nw = normalize(
		wn + (vec3(h1(vec3(c, id + 1.)), h1(vec3(c, id + 2.)), h1(vec3(c, id + 4.))) - .5) * .02);
	float fr = .24 + .76 * pow(1. - max(0., -dot(d, nw)), 3.);
	vec3 r = reflect(d, nw), e = far ? sky(r) : around(p, r, i);
	col = room * (1. - fr) + e * fr * 1.3;
	// the steel between the panes and the floors
	float lx = min(f.x, 1. - f.x) * pw * dn, ly = f.y * FH;
	col = mix(col, vec3(.030, .034, .045) + sky(r) * .18,
						max((1. - smoothstep(w * .55, w * 1.45, lx)) * .4, (1. - smoothstep(w, w * 2., ly)) * .8));
	// the corners that turn, lit, and the light under the roof
	col += (k * .6 + .32) * (1. - smoothstep(w, w * 2.4, min(u, .5 - u)));
	col += k * .5 * exp(-y * 6.);
	return col * dim * (1. + .25 * smoothstep(1., 1.2, C[i].a));
}

void main() {
	vec2 f = vec2(gl_FragCoord.x - R.x * .5, gl_FragCoord.y - B) / S;
	vec3 e = vec3(0, E, -13.), d = normalize(vec3(f, 0) - e), bg = vec3(8, 9, 13) / 255., c = vec3(0);
	float px = 1. / S, t;
	int i = find(e, d, t);
	bool solid = i >= 0;
	if (solid) {
		c = face(i, e + d * t, d, px, false);
	} else if (d.y < 0.) {
		// the wet floor in front of them
		vec3 p = e + d * (-E / d.y);
		float w = h1(vec3(floor(p.x * 60.), floor(p.z * 14.), 1.)), fade = exp(f.y * 2.2);
		vec3 r = normalize(vec3(d.x + (w - .5) * .03, -d.y + (w - .5) * .02, d.z));
		int j = find(p, r, t);
		if (j >= 0) c = face(j, p + r * t, r, px * 2.5, true) * .62 * fade;
		for (int k = 0; k < M; k++) {
			if (k >= N) break;
			float x = p.x - T[k].x;
			c += C[k].rgb * C[k].a * .10 * min(1., T[k].y) * exp(-(x * x * 3. + p.z * p.z * .35)) * fade;
		}
	}
	// the air carries a little of their light
	if (!solid) {
		for (int k = 0; k < M; k++) {
			if (k >= N) break;
			vec2 q = abs(f - vec2(T[k].x, T[k].y * .5)) - vec2(.28, T[k].y * .5);
			c += C[k].rgb * C[k].a * exp(-length(max(q, 0.)) * 4.5) * min(1., T[k].y) * .055;
		}
	}
	c = 1. - exp(-c * 1.55);
	c += (h1(vec3(gl_FragCoord.xy, 2.)) - .5) / 200.;
	// the edges of the picture are the page
	o = vec4(solid ? max(c, bg * .8) : bg + c * smoothstep(0., .35, gl_FragCoord.y / B), 1);
}
