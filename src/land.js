import { horizon } from './horizon.js'
import { nightSky, dusk, amber, afterglow } from './skytime.js'
import { T, C, pi, sin, cos, rand, mesh } from './art.js'
import { lagoon, mirrorWater } from './sea.js'
import skyURL from '../assets/sky.png'
export const clock = { value: 0 }
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const hill = (x, z, a, b, w, d) => Math.exp(-(((x - a) / w) ** 2 + ((z - b) / d) ** 2))
// The eastern valley joins the old archipelago via the southern wheat field.
export function height(x, z) {
  if (x < 35) return oldLand(x, z)
  const dx = x - 90
  const shore = Math.hypot(dx / 57, (z - 14) / 73)
  const apron = clamp((1.06 - shore) * 6.5)
  const shelf = clamp((Math.abs(dx) - 23 + 4 * sin(0.1 * z) + 2 * sin(0.26 * x)) * 0.18)
  const plain =
    4.8 +
    1.36 * sin(0.092 * z + 0.05 * x) +
    0.67 * cos(0.23 * x - 0.12 * z) +
    0.18 * sin(z * 0.47 + x * 0.31) +
    12 * hill(x, z, 88, 58, 28, 19) +
    5 * hill(x, z, 69, 10, 19, 15) +
    shelf * (7 + 2.7 * sin(z * 0.15 + x * 0.12)) -
    11 * hill(x, z, 111, 3, 10, 17) -
    7 * hill(x, z, 115, 19, 8, 13)
  const east = -6 + (plain + 6) * apron
  const link = 3.3 - ((z - 46 - 2 * sin(x * 0.16)) / 5) ** 2
  let y = Math.max(east, x < 60 ? oldLand(x, z) : -6, x < 78 ? link : -6)
  const t = clamp((z + 48) / 8) * clamp((-z - 26) / 6) * clamp((9 - Math.abs(dx)) * 0.25)
  if (z < -38 && Math.abs(dx) < 3.9) y = Math.min(y, 3.82)
  return y + (3.96 - y) * t
}
function oldLand(x, z) {
  const h =
    -6 +
    21 * hill(x, z, -5, 35, 30, 24) +
    11 * hill(x, z, 13, 3, 19, 18) +
    13 * hill(x, z, -23, -11, 17, 18) +
    17 * hill(x, z, 4, -46, 27, 20) +
    10 * hill(x, z, -10, -27, 15, 21) +
    15 * hill(x, z, 40, -25, 14, 15) +
    19 * hill(x, z, -45, 22, 13, 14) +
    18 * hill(x, z, 25, 47, 15, 15)
  return (
    h -
    11 * hill(x, z, 3, -17, 15, 13) -
    3.3 * hill(x, z, -12, -29, 17, 12) +
    sin(x * 0.23 + z * 0.1) * 0.82 +
    sin(z * 0.37 - x * 0.12) * 0.49 +
    sin(x * 0.54 + z * 0.43) * 0.18 +
    cos(z * 0.67 - x * 0.43) * 0.08
  )
}
export const pathX = (z) =>
  z > 0
    ? 5 + 5 * sin((28 - z) * 0.22 - 1.57) + 4 * Math.exp((-z * z) / 50)
    : 4.05 + sin(z * 0.35) * 1.8 + Math.max(z, -20) * 1.16 + Math.max(0, -z - 20) * 0.91
export function trail(x, z) {
  if (x > 42)
    return Math.min(
      Math.abs(x - 90 - 3.1 * sin(z * 0.124) * clamp((z + 37) / 15)),
      Math.abs(z - 46 - 2 * sin(x * 0.16)) + Math.max(0, x - 90)
    )
  const main = Math.abs(x - pathX(z)) * (z < 0 ? 0.68 : 0.9)
  return Math.min(
    main,
    Math.abs(z - (-14 + sin(x * 0.16) * 4)) + 0.6 + Math.max(0, Math.abs(x + 17) - 10),
    Math.abs(z - 42 + sin(x * 0.24) * 3) + 0.6 + Math.max(0, Math.abs(x - 12) - 12)
  )
}
export const bells = [
  [10, 7, '潮騒の風車'],
  [-23, -11, '桜守の丘'],
  [4, -46, '天環の聖堂'],
]
export const motes = [
  [3, 21],
  [8, 16],
  [13, 12],
  [7, 2],
  [1, -4],
  [-8, -9],
  [-16, -14],
  [-17, -22],
  [-10, -29],
  [-4, -36],
  [1, -41],
  [20, 44],
  [28, 48],
  [-17, 32],
  [-43, 22],
  [39, -25],
  [36, -20],
  [13, -42],
]
const glsl = `
float hash(vec2 p){return fract(sin(dot(mod(p,257.),vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
`
export function landscape(scene) {
  const skyMap = new T.TextureLoader().load(skyURL)
  skyMap.colorSpace = T.SRGBColorSpace
  skyMap.wrapS = T.MirroredRepeatWrapping
  const sky = mesh(
    scene,
    new T.SphereGeometry(420, 48, 32),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: { map: { value: skyMap }, time: clock, dusk, amber },
      vertexShader: `varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform sampler2D map;uniform float time,dusk,amber;varying vec3 dir;
 ${nightSky}
 ${afterglow}
 void main(){
 vec3 d=normalize(dir);float a=atan(d.x,-d.z)/6.2831853;
 vec3 c=textureLod(map,vec2(.5+a*4.+sin(time*.029)*.032,clamp(.115+asin(d.y)*1.52,0.,1.)),0.).rgb;
 c=mix(c,vec3(.028,.205,.72),smoothstep(.436,.563,d.y));
 c=mix(vec3(.71,.94,1.),c,smoothstep(-.08,.1,d.y));
 c+=vec3(1.,.88,.61)*pow(max(0.,dot(d,normalize(vec3(-.65,.46,-.72)))),14.)*.45;
 if(amber>.001)c=mix(c,warmSky(c,d),smoothstep(0.,1.,amber));
 if(dusk>.001)c=mix(c,night(c,d,a),smoothstep(0.,1.,dusk));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
    })
  )
  sky.castShadow = false
  sky.renderOrder = -10
  const g = new T.PlaneGeometry(240, 180, 600, 450)
  g.rotateX(-pi / 2)
  g.translate(42, 0, 5)
  const a = g.attributes.position,
    colors = [],
    depths = new Uint8Array(601 * 451)
  const greens = ['#66b856', '#a1cf51', '#c5da56', '#479e65'].map(C),
    sand = C('#ebd093'),
    dirt = C('#deaf66'),
    cliff = C('#777e93')
  for (let i = 0; i < a.count; i++) {
    const x = a.getX(i),
      z = a.getZ(i),
      y = height(x, z),
      s = Math.hypot(height(x + 0.3, z) - y, height(x, z + 0.3) - y) / 0.3
    a.setY(i, y)
    const d = trail(x, z),
      f = sin(x * 0.32 + z * 0.21) + sin(z * 0.6 - x * 0.14) + sin(x * 0.72 + z * 0.14)
    const c = greens[0]
      .clone()
      .lerp(greens[1], clamp(0.55 + f * 0.32))
      .lerp(greens[2], clamp((f - 1) * 0.39))
      .lerp(greens[3], clamp(-0.3 - f * 0.42))
    c.lerp(dirt, clamp(2.45 - d * 1.5 + 0.25 * sin(z * 2 + x)))
      .lerp(sand, clamp(2 - y))
      .lerp(cliff, clamp((s - 0.78) * 2.9))
    const light = 0.92 + 0.11 * sin(x * 0.17 + z * 0.15) + 0.09 * sin(x * 0.39 - z * 0.25)
    c.multiplyScalar((0.97 + rand() * 0.06) * light)
    c.lerp(C('#385d77'), clamp((s - 0.42) * 0.28) * clamp((8 - y) * 0.14))
    colors.push(c.r, c.g, c.b)
    depths[i] = Math.round(clamp((1 - y) / 8) * 255)
  }
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.computeVertexNormals()
  const ground = mesh(scene, g, new T.MeshStandardMaterial({ vertexColors: true }))
  ground.material.onBeforeCompile = (s) => {
    s.vertexShader =
      'varying vec3 vLand;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvLand=position;')
    s.fragmentShader =
      'varying vec3 vLand;\n' +
      glsl +
      s.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
 vec2 uvL=vLand.xz;
 if(vLand.x>52.){
   vec3 slope=normalize(cross(dFdx(vLand),dFdy(vLand)));
   float rockFace=1.-smoothstep(.52,.76,abs(slope.y));
   vec2 seam=vec2(vLand.x*.68+vLand.z*.84+.23*vLand.y,vLand.y);
   float fractures=noise(seam*vec2(.83,.14))+.11*noise(seam*vec2(1.72,.82));
   float strata=noise(seam*vec2(.22,.83)+fractures*.43);
   vec3 tint=mix(vec3(.29,.35,.46),vec3(.63,.59,.53),smoothstep(.31,.89,fractures));
   tint*=.87+.17*step(.51,strata)+.07*step(.58,fractures);
   diffuseColor.rgb=mix(diffuseColor.rgb,tint,.86*rockFace);
 }
 diffuseColor.rgb*=.8+.21*noise(uvL*2.)+.11*noise(uvL*12.)+.08*step(.58,noise(uvL*5.));
 `
      )
  }
  const seabed = new T.DataTexture(depths, 601, 451, T.RedFormat)
  seabed.minFilter = seabed.magFilter = T.LinearFilter
  seabed.needsUpdate = true
  const ocean = mesh(
    scene,
    new T.PlaneGeometry(900, 900),
    new T.ShaderMaterial({
      uniforms: {
        time: clock,
        dusk,
        amber,
        clouds: { value: skyMap },
        seabed: { value: seabed },
      },
      vertexShader: `varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
      fragmentShader: glsl + lagoon,
    })
  )
  ocean.rotation.x = -pi / 2
  ocean.castShadow = false
  horizon(scene, glsl)
  return { sky, ground, reflect: mirrorWater(ocean, sky) }
}
