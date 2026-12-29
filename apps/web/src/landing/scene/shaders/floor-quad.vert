layout(location = 0) in vec4 a;
layout(location = 1) in vec4 c;
uniform vec2 R, P;
uniform vec3 RT, UP, FW;
uniform float S, CAM;
out vec2 v;
out vec4 k;
void main() {
	vec3 e = vec3(a.x, .004, a.y) - (vec3(0, .2, 0) - FW * CAM);
	float z = dot(e, FW);
	vec2 s = vec2(dot(e, RT), -dot(e, UP)) * S + 0.;
	vec2 n = ((P * z / CAM + s) / R);
	gl_Position = vec4(n.x * 2. * CAM - z, z - n.y * 2. * CAM, 0., z);
	v = a.zw;
	k = c;
}
