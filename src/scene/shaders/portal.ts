/* InteractivePortal: swirling disc inside the contact ring. */
export const portalVertex = /* glsl */ `
varying vec2 vU;
void main() {
  vU = uv * 2.0 - 1.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

export const portalFragment = /* glsl */ `
varying vec2 vU;
uniform float uTime;
void main() {
  float r = length(vU);
  float an = atan(vU.y, vU.x);
  float w = 0.6 + 0.4 * sin(an * 7.0 + uTime * 1.3 + r * 9.0);
  float a = pow(r, 3.2) * w * 0.9 + 0.05 * (1.0 - r);
  vec3 c = mix(vec3(0.90, 0.37, 0.21), vec3(1.0, 0.6, 0.25), w);
  gl_FragColor = vec4(c * a, a);
}`;
