import { tablet } from './device.js'
import { T, C, pi, tau, sin, cos, R, mesh, group } from './art.js'

// Tree stands are a separate stream, so changing their density doesn't move
// any landmark, collision shape, flower or tree in the playable area.
function treeline(parent) {
  let state = 460179
  const random = () => (state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296
  const pos = [],
    colors = [],
    indices = []
  const cold = C('#2d697a'),
    warm = C('#66998a'),
    light = C('#a2c791')
  function point(x, y, z, c) {
    pos.push(x, y, z)
    colors.push(c.r, c.g, c.b)
  }
  function tree(x, y, z, angle, crowd) {
    if (y < 0.72 || y > 18.9 || random() > 0.36 * crowd) return
    const h = (0.94 + random() * 2.55) * Math.min(1, 0.66 + y * 0.13)
    const w = h * (0.13 + random() * 0.099)
    const c = cold.clone().lerp(warm, random() * 0.66 + 0.16 * crowd)
    const tip = c.clone().lerp(light, 0.17 + random() * 0.29)
    const lean = (random() - 0.5) * h * 0.117
    y -= 0.23
    for (let k = 0; k < 3; k++) {
      const r = w * (1 - 0.241 * k),
        a = angle + 0.46 * k
      const base = pos.length / 3
      point(x + lean, y + h * (0.59 + 0.205 * k), z, tip)
      for (let j = 0; j < 4; j++) {
        const rad = a + pi * j * 0.5
        point(x + cos(rad) * r, y + h * (k * 0.22 + 0.026 * sin(rad * 7)), z + sin(rad) * r, c)
        indices.push(base, base + 1 + ((j + 1) % 4), base + j + 1)
      }
    }
  }
  function finish() {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    const forest = mesh(
      parent,
      geo,
      new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
    )
    forest.castShadow = forest.receiveShadow = false
  }
  return { tree, finish }
}

// Silica terraces and cedar groves, with two more distant ranges beyond.
export function horizon(scene, glsl) {
  const far = group(scene)
  const woods = treeline(far)
  const stone = new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true })
  stone.onBeforeCompile = (s) => {
    s.vertexShader =
      'varying vec3 ridge; varying float slope;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nridge=position;slope=normal.y;'
      )
    s.fragmentShader =
      glsl +
      'varying vec3 ridge; varying float slope;\n' +
      s.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec2 r=vec2(ridge.x*.48-ridge.z*.38,ridge.y);
        float veins=noise(r*vec2(.29,.107));
        float cuts=noise(r*vec2(.28,1.21)+veins*3.1);
        float b=1.-smoothstep(.32,.71,slope);
        diffuseColor.rgb*=.89+.14*veins+.07*step(.461,cuts);
        diffuseColor.rgb*=1.-.12*b*step(.57,veins+.12*cuts);
        diffuseColor.rgb+=vec3(.016,.038,.049)*b;
        float closeRidge=1.-smoothstep(245.,278.,length(ridge.xz));
        float grass=closeRidge*smoothstep(.71,.87,slope+(cuts-.5)*.21);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.092,.273,.208),vec3(.322,.548,.223),smoothstep(.39,.68,veins)),grass*.73);
        float line=smoothstep(30.,37.,ridge.y+3.16*(slope-.5)+6.6*(veins-.5)+3.73*(cuts-.5));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.864,.97),line);
    `
      )
  }
  const bases = ['#539395', '#5279a4', '#728bc9'].map(C)
  const tops = ['#70a29c', '#6c92bc', '#869cd8'].map(C)
  const mist = C('#92c8d7')
  for (let layer = 0; layer < 3; layer++) {
    const count = tablet ? 320 : 760,
      rows = tablet ? 9 : 28,
      verts = [],
      cols = [],
      indices = []
    for (let j = 0; j <= rows; j++) {
      const v = j / rows
      let seam = 0
      for (let i = 0; i <= count; i++) {
        const a = (tau * i) / count + layer * 1.4
        const ridges =
          sin(6 * a + layer * 2) +
          0.48 * sin(14 * a + layer * 13) +
          0.22 * cos(28 * a - 2) +
          0.17 * sin(47 * a) +
          0.09 * sin(93 * a)
        const h = (layer * 11 + 15 + ridges * (7 + layer * 3)) * (0.86 + 0.14 * cos(8 * a))
        const edge = sin(v * pi),
          terrace = cos(a * 19 + v * 9.6) + 0.39 * cos(13 * a - v * 17.44)
        const y = -3 + h * v + edge * (sin(a * 69 + j * 0.187) * 0.78 + terrace * 0.43)
        const jitter = R(-0.12, 0.12)
        if (!i) seam = jitter
        const d =
          286 +
          layer * 35 +
          v * 31 +
          9 * sin(a * 5 + layer) +
          sin(49 * a + v * 3) * 2.2 +
          cos(a * 94 - v) * 1.32 +
          edge * 1.17 * terrace +
          (i === count ? seam : jitter)
        const x = sin(a) * d,
          z = cos(a) * d
        verts.push(x, y, z)
        const c = bases[layer]
          .clone()
          .lerp(tops[layer], v)
          .lerp(mist, 0.51 * Math.exp(-Math.max(0, y) * 0.34))
        cols.push(c.r, c.g, c.b)
        const k = j * (count + 1) + i
        if (i && j) indices.push(k - count - 2, k - 1, k, k - count - 2, k, k - count - 1)
        if (layer === 0 && i !== count) {
          const crowd =
            0.53 + 0.36 * sin(28 * a - 7 * v) + 0.25 * sin(16 * a + 17 * v) + 0.19 * cos(39 * a - 11 * v)
          woods.tree(x, y, z, a, crowd)
        }
      }
    }
    for (let k = (rows + 1) * (count + 1); k < 761 * 29; k++) R(0, 1)
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(verts, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(cols, 3))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    const normals = geo.attributes.normal
    for (let j = 0; j <= rows; j++) {
      const start = j * (count + 1),
        end = start + count
      normals.setXYZ(end, normals.getX(start), normals.getY(start), normals.getZ(start))
    }
    const peaks = mesh(far, geo, stone)
    peaks.castShadow = peaks.receiveShadow = false
  }
  woods.finish()
}
