precision highp float;
uniform sampler2D X;
in vec2 v;
in vec4 k;
out vec4 o;
void main() {
	float a = texture(X, v).a * k.a;
	o = vec4(k.rgb * a, a);
}
