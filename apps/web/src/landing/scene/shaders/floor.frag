out vec4 o;
void main() {
	vec2 f = vec2(gl_FragCoord.x, R.y - gl_FragCoord.y);
	vec3 ro, rd;
	ray(f, ro, rd);
	vec3 c = vec3(0);
	if (rd.y < -.002) {
		float t = -ro.y / rd.y;
		vec2 q = (ro + rd * t).xz;
		c = floorAt(q);
		c *= 1. -
				 .55 *
						 exp(-max(max(max(dot(q, vec2(-.866, -.5)), dot(q, vec2(.866, -.5))), q.y) -
													.62,
											0.) *
								 7.) *
						 step(.62, max(max(dot(q, vec2(-.866, -.5)), dot(q, vec2(.866, -.5))), q.y)) *
						 .7;
	}
	// mist over the floor, in sheets one above the other, so it parts as the camera moves
	float j = .5;
	for (int i = 0; i < 5; i++) {
		float y = .10 + (float(i) + j) * .23;
		float t = (y - ro.y) / rd.y;
		if (t < 0. || t > 40.) continue;
		vec2 q = (ro + rd * t).xz;
		float m = nz(q * .045 + vec2(T * .0016 + y * .13, -T * .0011)).r *
							nz(q * .11 + vec2(-T * .0027, y * .31 + T * .0019)).g;
		m = smoothstep(.10, .52, m);
#ifdef WHITE
		m *= smoothstep(9., 4., t);
#endif
		c += (light(q, .35 + y) * .28 + vec3(.0065, .0075, .0115) * exp(-dot(q, q) * .02)) *
				 m * exp(-y * 1.25);
	}
	o = vec4(sqrt(c / 4.), 1);
}
