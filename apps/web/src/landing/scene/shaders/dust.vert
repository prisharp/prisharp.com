uniform float SIDE, DP;
out float b;
out vec3 k;
float r(float n) {
	return fract(sin(n * 12.9898) * 43758.5453);
}
void main() {
	float i = float(gl_VertexID) + 1.;
	vec3 x = vec3(r(i) * 12. - 5., .05 + 1.7 * r(i + .3) * r(i + .7), r(i + .5) * 7. - 2.5);
	x +=
			.35 * vec3(sin(T * .028 + i), .35 * sin(T * .044 + i * 2.), cos(T * .024 + i * 3.));
	vec3 e = x - (TG - FW * CAM);
	float z = dot(e, FW);
	vec2 s = vec2(dot(e, RT), -dot(e, UP)) * CAM / z;
	vec2 px = P + s * S;
	gl_Position = vec4(px.x / R.x * 2. - 1., 1. - px.y / R.y * 2., 0, 1);
	float side = sign(z - CAM);
	if (z < .6 || side != SIDE) gl_Position = vec4(3., 3., 3., 1.);
	float w = (.010 + .022 * r(i + .9) * r(i + .1)) * CAM / z * S, f = abs(z - CAM) / CAM;
	gl_PointSize = max(w * (1. + f * 3.), 1.6 * DP);
	k = light(x.xz, .5 + x.y) * .55 * exp(-x.y * .7) + .01;
	b = .9 / (1. + f * 7.);
}
