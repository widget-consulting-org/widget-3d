/* DigitalGrid: two-scale anti-aliased grid that fades with distance and pulses along Z. */
export const gridVertex = /* glsl */ `
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

export const gridFragment = /* glsl */ `
varying vec3 vW;
uniform vec3 uCam;
uniform float uTime;
uniform float uSky;
uniform vec3 cA;
uniform vec3 cB;
float grid(vec2 p, float s) {
  vec2 q = p / s;
  vec2 g = abs(fract(q - 0.5) - 0.5) / fwidth(q);
  return 1.0 - min(min(g.x, g.y), 1.0);
}
void main() {
  float g1 = grid(vW.xz, 8.0);
  float g2 = grid(vW.xz, 40.0);
  float d = distance(vW.xz, uCam.xz);
  float fade = exp(-d * 0.0075);
  float flow = 0.5 + 0.5 * sin(vW.z * 0.07 + uTime * 1.4);
  vec3 col = mix(cA, cB, g2 * flow);
  float a = (g1 * 0.8 + g2 * (0.8 + 0.5 * flow)) * fade * (1.0 - uSky);
  gl_FragColor = vec4(col * a, a);
}`;
