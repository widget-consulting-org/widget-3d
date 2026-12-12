/* ParticleField: drift is computed on the GPU, so the CPU never touches the buffer. */
export const particlesVertex = /* glsl */ `
attribute float aS;
uniform float uTime;
uniform float uPx;
varying float vA;
varying float vS;
void main() {
  vec3 p = position;
  p.y += sin(uTime * 0.3 + aS * 40.0) * 1.5;
  p.x += cos(uTime * 0.2 + aS * 25.0);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float dz = max(1.0, -mv.z);
  gl_PointSize = uPx * (1.0 + aS * 2.5) * (70.0 / dz);
  vA = clamp(1.0 - dz / 240.0, 0.0, 1.0);
  vS = aS;
}`;

export const particlesFragment = /* glsl */ `
varying float vA;
varying float vS;
uniform float uSky;
void main() {
  float r = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, r) * vA * (1.0 - uSky);
  vec3 c = vS > 0.78 ? vec3(0.26, 0.85, 0.91) : vec3(1.0, 0.6, 0.25);
  gl_FragColor = vec4(c * a, a);
}`;
