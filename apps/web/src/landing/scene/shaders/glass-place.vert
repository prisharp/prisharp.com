uniform vec4 BX;
uniform vec2 R;
out vec2 v;
void main() {
	vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1);
	v = vec2(q.x, 1. - q.y);
	vec2 p = (BX.xy + q * BX.zw) / R;
	gl_Position = vec4(p.x * 2. - 1., 1. - p.y * 2., 0, 1);
}
