precision highp float;
uniform sampler2D X;
uniform vec2 R;
out vec4 o;
vec3 tone(vec3 c) {
	float m = max(c.r, max(c.g, c.b)),
				t = m < .6 ? m : .6 + .4 * (1. - exp(-(m - .6) * 1.9));
	c *= t / max(m, 1e-4);
	return mix(c, vec3(t), smoothstep(1.3, 3.6, m) * .7);
}
void main() {
	vec3 c = texture(X, gl_FragCoord.xy / R).rgb;
	c = pow(tone(c * c * 4.), vec3(1. / 2.2));
	o = vec4(
			c + (fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .005837)))) - .5) /
							200.,
			1);
}
