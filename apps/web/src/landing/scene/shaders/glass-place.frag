precision highp float;
uniform sampler2D X, NZ;
uniform vec4 PA, BX;
uniform float T;
in vec2 v;
out vec4 o;
void main() {
	o = texture(X, v);
	vec2 d = PA.zw - PA.xy, p = BX.xy + v * BX.zw - PA.xy;
	float l = dot(d, d), u = dot(p, d) / l, s = u * 1.43,
				e = abs(p.x * d.y - p.y * d.x) / l,
				n = texture(NZ, vec2(.31, s * .15 - T * .15)).g * .7 +
						texture(NZ, vec2(1.113, s * .31 - T * .27)).r * .3,
				m = max(o.r, max(o.g, o.b));
	o.rgb *= mix(1., mix(.5, 1.25, smoothstep(.33, .67, n)),
							 smoothstep(.42, .8, m) * smoothstep(.42, .2, e));
	o.rgb = min(o.rgb, vec3(o.a));
}
