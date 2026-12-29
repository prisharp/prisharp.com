precision highp float;
in float b;
in vec3 k;
out vec4 o;
void main() {
	float d = length(gl_PointCoord - .5) * 2.;
	o = vec4(sqrt(min(k, 1.)) * b * smoothstep(1., .2, d), 0);
}
