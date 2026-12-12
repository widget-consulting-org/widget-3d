/* OpenSky dome: daylight gradient with a sun disc and halo. Drawn behind everything. */
export const domeVertex = /* glsl */ `
varying vec3 vD;
void main() {
  vD = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

export const domeFragment = /* glsl */ `
varying vec3 vD;
uniform float uSky;
void main() {
  vec3 d = normalize(vD);
  float h = d.y;
  vec3 c = mix(vec3(0.80, 0.92, 0.99), vec3(0.15, 0.45, 0.84), smoothstep(0.0, 0.75, h));
  c = mix(c, vec3(0.70, 0.85, 0.96), smoothstep(0.0, -0.35, h));
  float s = max(dot(d, normalize(vec3(0.28, 0.32, -1.0))), 0.0);
  c += vec3(1.0, 0.86, 0.62) * pow(s, 320.0) + vec3(1.0, 0.92, 0.8) * pow(s, 14.0) * 0.28;
  gl_FragColor = vec4(c, uSky);
}`;

/* Clouds: big soft point sprites, sized in world units (uScale converts to pixels). */
export const cloudVertex = /* glsl */ `
attribute float aSize;
uniform float uScale;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = min(900.0, uScale * aSize / max(1.0, -mv.z));
}`;

export const cloudFragment = /* glsl */ `
uniform float uSky;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  float r = length(q);
  float a = smoothstep(0.5, 0.08, r) * 0.5 * uSky;
  vec3 c = mix(vec3(1.0), vec3(0.78, 0.86, 0.95), smoothstep(-0.1, 0.45, q.y));
  gl_FragColor = vec4(c, a);
}`;
