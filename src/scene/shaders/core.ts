/* EnergyCore: the distant cyan sphere at the end of the corridor. */
export const coreVertex = /* glsl */ `
varying vec3 vN;
varying vec3 vP;
void main() {
  vN = normalize(normalMatrix * normal);
  vP = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

export const coreFragment = /* glsl */ `
varying vec3 vN;
varying vec3 vP;
uniform float uTime;
uniform float uSky;
void main() {
  float f = pow(max(vN.z, 0.0), 0.8);
  vec3 c = mix(vec3(0.04, 0.30, 0.38), vec3(0.42, 0.95, 1.0), f);
  c += 0.07 * sin(vP.y * 0.7 + uTime * 0.8) + 0.05 * sin(vP.x * 0.5 - uTime * 0.5);
  // fades out quickly as daylight comes in
  gl_FragColor = vec4(c, clamp(1.0 - uSky * 1.8, 0.0, 1.0));
}`;
