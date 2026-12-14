import { T, pi, tau, sin, cos, mesh, group, rock, bake, ball, ring, sweep, panel, loft } from './art.js'
const gold = '#ffca64',
  light = '#fff4d1',
  teal = '#1ac6c4',
  dark = '#20264c',
  red = '#d62947',
  navy = '#273467'
export const toon = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
toon.onBeforeCompile = (s) => {
  s.fragmentShader = s.fragmentShader.replace(
    '#include <opaque_fragment>',
    `
 float key=dot(normal,normalize(vec3(-.56,.69,.47)));
 float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
 vec3 albedo=diffuseColor.rgb;
 vec3 shade=vec3(.68,.62,.79)+smoothstep(-.08,.04,key)*vec3(.32,.34,.27);
 vec3 inked=albedo*shade;
 outgoingLight=mix(inked,outgoingLight,.46)+rim*vec3(.16,.15,.19)*smoothstep(-.58,.4,key);
 outgoingLight+=smoothstep(.45,.88,key)*vec3(.041,.033,.019);
 #include <opaque_fragment>
 `
  )
}
const ink = new T.ShaderMaterial({
  side: T.BackSide,
  depthWrite: true,
  polygonOffset: true,
  polygonOffsetFactor: 1,
  polygonOffsetUnits: 1,
  vertexColors: true,
  vertexShader: `varying vec3 pigment;
 void main(){
 vec3 norm=normalize(normalMatrix*normal);
 vec4 mv=modelViewMatrix*vec4(position,1.);
 mv.xyz+=norm*clamp(-mv.z*.0014,.0028,.009);
 mv.z-=.001;
 gl_Position=projectionMatrix*mv;
 pigment=color.rgb;
 }`,
  fragmentShader: `varying vec3 pigment;
 void main(){
 gl_FragColor=vec4(vec3(.017,.011,.034)+pigment*vec3(.18,.104,.151),1.);
 #include <colorspace_fragment>
 }`,
})
export function finish(g, withInk = true) {
  const m = bake(g, toon)
  if (withInk) outline(g, m)
  return m
}
export function outline(g, m) {
  const e = mesh(g, m.geometry, ink)
  e.castShadow = false
  e.receiveShadow = false
  e.renderOrder = 2
}
// Interpolate a cross-section of the travelling coat, following the curve of the pleats.
export function train(parent, s) {
  const g = group(parent, s * 0.09, 0.074, -0.082),
    a = group(g)
  const curve = (u, v, layer = 0) => [
    s * (0.048 + 0.12 * v + 0.07 * sin(pi * v) + u * (0.055 + 0.062 * v)),
    0.01 - v * (0.76 - 0.086 * Math.abs(u)),
    -0.046 - 0.162 * Math.sin(v * 2.14) - 0.033 * v + 0.023 * cos(pi * u) + 0.045 * u - layer,
  ]
  for (let j = 0; j < 16; j++) {
    const v = j / 16,
      t = (j + 1) / 16
    for (let i = 0; i < 8; i++) {
      const u = i / 4 - 1
      const col = i === 0 || i === 7 ? navy : j >= 14 ? dark : i < 4 ? '#f8e8ce' : '#fff8ec'
      panel(a, col, [curve(u, v), curve(u + 0.25, v), curve(u + 0.25, t), curve(u, t)])
    }
  }
  function thread(c, k, pts, h = 0.004) {
    sweep(
      a,
      c,
      pts.map(([u, v]) => curve(u, v, h)),
      k
    )
  }
  for (const e of [-1, 1]) {
    thread(
      gold,
      0.006,
      Array.from({ length: 9 }, (_, i) => [e * 0.81, i / 8])
    )
    thread(
      '#f4af45',
      0.003,
      Array.from({ length: 9 }, (_, i) => [e * 0.68, i / 8])
    )
    thread(gold, 0.006, [
      [e * 0.73, 0.79],
      [e * 0.43, 0.82],
      [0, 0.92],
    ])
    thread(navy, 0.011, [
      [e * 0.64, 0.71],
      [e * 0.36, 0.65],
      [0, 0.53],
    ])
    thread(
      teal,
      0.006,
      [
        [e * 0.55, 0.71],
        [e * 0.3, 0.66],
        [0, 0.55],
      ],
      0.014
    )
  }
  thread(gold, 0.006, [
    [-1, 0.99],
    [0, 0.99],
    [1, 0.99],
  ])
  const [x, y, z] = curve(0, 0.745, 0.007)
  rock(a, gold, x, y, z, 0.035, 0.078, 0.014)
  rock(a, teal, x, y, z - 0.011, 0.023, 0.061, 0.013)
  const tip = curve(0, 1, 0.006)
  ball(a, gold, ...tip, 0.014, 0.014, 0.014, 8)
  rock(a, '#38e7e4', tip[0], tip[1] - 0.045, tip[2], 0.02, 0.042, 0.02)
  finish(a, false)
  return g
}
export function ornament(g, s) {
  const b = group(g, s * 0.172, -0.045, -0.165)
  b.rotation.y = -s * 0.4
  for (let j = 0; j < 6; j++) {
    const q = group(b)
    q.rotation.z = (tau * j) / 6
    ball(q, gold, 0, 0.052, -0.005, 0.032, 0.054, 0.019, 10)
    ball(q, red, 0, 0.05, -0.015, 0.026, 0.048, 0.019, 10)
  }
  ball(b, light, 0, 0, -0.031, 0.036)
  ball(b, teal, 0, 0, -0.054, 0.021)
  for (let i = 0; i < 2; i++) {
    const a = group(b)
    a.rotation.z = s * (0.51 + i * 0.39)
    loft(
      a,
      light,
      [
        [0, 0.04, 0, 0.018, 0.007],
        [0, 0.116, 0.014, 0.029, 0.013],
        [s * 0.023, 0.209, 0.021, 0.001, 0.001],
      ],
      8
    )
    sweep(
      a,
      gold,
      [
        [0, 0.05, -0.009],
        [0, 0.116, -0.006],
        [s * 0.018, 0.195, 0.01],
      ],
      0.004
    )
  }
}
export function embroider(g) {
  const pad = group(g, 0, 0.395, -0.115)
  for (const s of [-1, 1]) {
    sweep(
      pad,
      gold,
      [
        [s * 0.171, 0.04, 0.043],
        [s * 0.126, -0.049, -0.014],
        [s * 0.054, -0.091, -0.036],
        [0, -0.171, -0.025],
      ],
      0.009
    )
    for (let j = 0; j < 3; j++) {
      const x = s * (0.034 + j * 0.048),
        y = -0.087 + j * 0.023
      rock(pad, light, x, y, -0.028, 0.019, 0.047, 0.015).rotation.z = -s * 0.43
    }
  }
  const q = group(g, 0, 0.208, -0.133)
  for (const r of [0.065, 0.086]) ring(q, gold, 0, 0, 0, r, 0.005, 26)
  for (let i = 0; i < 8; i++) {
    const k = group(q)
    k.rotation.z = (i * pi) / 4
    rock(k, i % 2 === 0 ? gold : teal, 0, 0.075, -0.006, 0.012, i % 2 === 0 ? 0.034 : 0.02, 0.012)
  }
  rock(q, light, 0, 0, -0.018, 0.036, 0.067, 0.017)
  rock(q, teal, 0, 0, -0.028, 0.024, 0.048, 0.021)
}
