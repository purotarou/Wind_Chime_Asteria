import { tablet } from './device.js'
import { cloudShade } from './daylight.js'
// Local-coordinate brushwork for the village. All finishes occupy one texture
// array so a single merged draw can contain tiles, cut stone, wood and glass.
import { T, V, bake, tau, sin, cos } from './art.js'
import { dusk } from './skytime.js'
const surfaces = {
  brick: 0,
  shingles: 1,
  cedar: 2,
  slate: 3,
  brass: 4,
  tree: 5,
  pane: 6,
  lantern: 7,
  plaster: 8,
}
const samples = new Map()
for (const [name, codes] of Object.entries({
  brick: 'f3ead6 e2d2ae ffefd1 a49690 fff0ca b8a797 bcb7ac f7eac6 a58378',
  shingles: '1e4db7 e35d3e 218396 456898 da6041 bb4b3a',
  cedar: '774138 92543d 915740 ae734b 734440 674344',
  slate:
    'ded5bd ece0ca e2cfb3 e8dac4 778792 938e96 69888a 8d929e 778293 818597 768b98 80858b 798896 8991a9 717e9a 737999',
  brass: 'f9bf57 e2b542 ffbb51 c08546 d19c51 ffcd64 f1b75a ffdd75',
  tree: '684550',
  pane: '33e0d0 83e5fb 5e9de7 243c64',
  lantern: 'fff1ad',
  plaster: 'fff0cb',
}))
  for (const code of codes.split(' ')) samples.set(parseInt(code, 16), surfaces[name])

// A private seed avoids changing the distribution of flowers or terrain.
function brushes() {
  let seed = 5629
  const rnd = (max = 1) => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296) * max
  const N = 512,
    layers = Object.keys(surfaces).length
  const size = tablet ? 256 : N
  const data = new Uint8Array(size * size * 4 * layers)
  const cv = document.createElement('canvas')
  cv.width = cv.height = size
  const c = cv.getContext('2d', { willReadFrequently: true })
  c.scale(size / N, size / N)
  const grad = (x, y, u, v, list) => {
    const g = c.createLinearGradient(x, y, u, v)
    list.forEach(([t, s]) => g.addColorStop(t, s))
    return g
  }
  function line(points, ink, w) {
    c.strokeStyle = ink
    c.lineWidth = w
    c.beginPath()
    points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
    c.stroke()
  }
  function fill(x, y, w, h, col, r = 0) {
    c.fillStyle = col
    if (!r) c.fillRect(x, y, w, h)
    else {
      c.beginPath()
      c.roundRect(x, y, w, h, r)
      c.fill()
    }
  }
  function mottled(n, span, vertical = false) {
    for (let i = 0; i < n; i++) {
      const x = rnd(N),
        y = rnd(N),
        w = (0.08 + rnd()) * span,
        h = (0.03 + rnd(0.29)) * span
      c.save()
      c.translate(x, y)
      c.rotate((vertical ? 1.57 : 0) + rnd(0.4) - 0.2)
      c.globalAlpha = 0.018 + rnd(0.085)
      c.fillStyle = i % 5 < 2 ? '#633c53' : '#fff0d8'
      c.beginPath()
      c.moveTo(0, 0)
      c.lineTo(w * 0.63, -h * 0.49)
      c.lineTo(w, h * 0.08)
      c.lineTo(w * 0.25, h * 0.42)
      c.closePath()
      c.fill()
      c.restore()
    }
  }
  for (let id = 0; id < layers; id++) {
    fill(0, 0, N, N, '#bababa')
    if (id === surfaces.brick) {
      fill(0, 0, N, N, '#8b8b95')
      for (let j = 0; j < 8; j++)
        for (let i = -1; i < 4; i++) {
          const x = i * 128 + (j % 2) * 64,
            y = j * 64
          fill(
            x + 1,
            y + 1,
            126,
            62,
            grad(0, y, 0, y + 64, [
              [0, '#a29fa4'],
              [0.2, '#c5c4bd'],
              [0.85, '#bababc'],
              [1, '#99949a'],
            ]),
            4
          )
          fill(x + 3, y + 3, 122, 2, '#e1e1d4')
          fill(x + 2, y + 2, 124, 59, i % 3 === 0 ? '#8c867d23' : '#f2f5f214', 5)
          line(
            [
              [x + 2, y + 54],
              [x + 8, y + 60],
              [x + 23, y + 61],
            ],
            '#a7a4a4',
            2
          )
          for (let a = 0; a < 6; a++)
            fill(x + 8 + rnd(105), y + 6 + rnd(49), 2 + rnd(9), 1 + rnd(2), '#9b877936')
        }
      mottled(1900, 31)
    }
    if (id === surfaces.shingles) {
      fill(0, 0, N, N, '#544b5d')
      for (let j = -1; j < 9; j++)
        for (let i = -1; i < 8; i++) {
          const x = i * 64 + (j % 2) * 32,
            y = j * 64
          fill(x, y, 64, 79, '#624f5f', 9)
          fill(
            x + 2,
            y,
            60,
            75,
            grad(0, y, 0, y + 75, [
              [0, '#574661'],
              [0.25, '#817587'],
              [0.62, '#c6bebe'],
              [0.9, '#cbc4b9'],
              [1, '#9c8488'],
            ]),
            8
          )
          fill(x + 4, y + 2, 4, 66, '#faeebc56', 3)
          fill(x + 55, y + 3, 3, 62, '#54274745', 2)
          line(
            [
              [x + 6, y + 64],
              [x + 10, y + 68],
              [x + 44, y + 68],
              [x + 54, y + 66],
            ],
            '#fbdeb99e',
            2
          )
          if ((i + j) % 3 === 1) fill(x + 2, y, 60, 74, '#fafafb24', 8)
        }
      mottled(1900, 21, true)
    }
    if (id === surfaces.cedar || id === surfaces.tree) {
      const bark = id === surfaces.tree
      fill(0, 0, N, N, bark ? '#aba2a9' : '#b4aeab')
      for (let i = 0; i < 185; i++) {
        const x = rnd(512),
          y = rnd(512),
          n = rnd(7) + 0.5
        const k = rnd(5),
          a = rnd(bark ? 8 : 3)
        const stroke = Array.from({ length: 65 }, (_, q) => [
          x + a * (sin((q * tau) / 64 + k) + 0.39 * sin((q * tau) / 16)),
          q * 8,
        ])
        line(stroke, i % 3 === 0 ? '#ffebbf39' : i % 3 === 1 ? '#56385335' : '#72294323', n)
        line(stroke.slice(0, Math.round(y / 8)), '#ffe19c27', 0.66)
      }
      for (let i = 0; i < 6; i++) {
        const x = 30 + rnd(450),
          y = 60 + rnd(392)
        for (let j = 0; j < 4; j++) {
          c.strokeStyle = j % 2 ? '#40274146' : '#fcddae51'
          c.lineWidth = 1 + rnd(2)
          c.beginPath()
          c.ellipse(x, y, 2 + j * 2, 8 + j * 8, 0, 0, tau)
          c.stroke()
        }
      }
      mottled(1100, 28, true)
    }
    if (id === surfaces.slate || id === surfaces.plaster) {
      mottled(890, 61)
      mottled(6800, 12)
      if (id === surfaces.slate) {
        for (let i = 0; i < 43; i++) {
          const x = rnd(N),
            y = rnd(N)
          const pts = [
            [x, y],
            [x + 15, y + 6],
            [x + 60, y + 7],
            [x + 68, y + 11],
            [x + 124, y + 12],
          ]
          line(pts, '#4d466243', rnd(4))
          line(
            pts.map(([a, b]) => [a, b - 2]),
            '#f1ffcd68',
            rnd(2)
          )
        }
      }
    }
    if (id === surfaces.brass) {
      fill(
        0,
        0,
        N,
        N,
        grad(0, 0, N, N, [
          [0, '#c5bb9f'],
          [0.22, '#fbe9cf'],
          [0.33, '#a18d8b'],
          [0.61, '#ffeac2'],
          [0.73, '#a0887e'],
          [1, '#c5bb9f'],
        ])
      )
      mottled(980, 18)
    }
    if (id === surfaces.pane) {
      fill(
        0,
        0,
        N,
        N,
        grad(0, 0, 0, N, [
          [0, '#514266'],
          [0.6, '#c2c2c2'],
          [1, '#fff3af'],
        ])
      )
      for (let i = -4; i < 8; i++) {
        line(
          [
            [i * 128, 0],
            [i * 128 + 512, 512],
          ],
          '#6147635c',
          9
        )
        line(
          [
            [i * 128, 512],
            [i * 128 + 512, 0],
          ],
          '#6147635c',
          9
        )
      }
    }
    data.set(c.getImageData(0, 0, size, size).data, id * size * size * 4)
  }
  const t = new T.DataArrayTexture(data, size, size, layers)
  t.generateMipmaps = true
  t.minFilter = T.LinearMipmapLinearFilter
  t.magFilter = T.LinearFilter
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.anisotropy = tablet ? 1 : 4
  t.needsUpdate = true
  return t
}
let finish
function getMaterial() {
  if (finish) return finish
  const maps = brushes()
  const mat = new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.89 })
  mat.onBeforeCompile = (s) => {
    s.uniforms.dusk = dusk
    s.uniforms.surfaces = { value: maps }
    s.vertexShader =
      'attribute vec3 glazeUV; varying vec3 uvBrush;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nuvBrush=glazeUV;')
    s.fragmentShader =
      'uniform highp sampler2DArray surfaces; uniform float dusk; varying vec3 uvBrush;\n' +
      s.fragmentShader
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
       vec3 texelPaint=texture(surfaces,vec3(uvBrush.xy,max(0.,uvBrush.z))).rgb;
       float finishId=floor(uvBrush.z+.5);
       if(finishId>=0.)diffuseColor.rgb*=texelPaint*1.413;
       if(finishId==6.) diffuseColor.rgb+=pow(1.-clamp(dot(normalize(vViewPosition),normalize(vNormal)),0.,1.),3.)*vec3(.10,.19,.24);
     `
        )
        .replace(
          '#include <opaque_fragment>',
          `
       float lightStrength=smoothstep(.23,.97,dusk);
       if(finishId==6.) outgoingLight+=vec3(1.,.48,.12)*(.56*texelPaint+.28)*lightStrength;
       if(finishId==7.) outgoingLight+=vec3(1.,.61,.22)*(.46+lightStrength);
       if(finishId==4.){
         float fres=1.-max(0.,dot(normalize(vViewPosition),normal));
         outgoingLight+=vec3(.32,.16,.031)*(.12+pow(fres,3.))*(1.-lightStrength*.48);
       }
       #include <opaque_fragment>
     `
        )
  }
  finish = mat
  return mat
}
// Batch by location on touch devices so off-screen scenery really leaves the draw list.
export function districts(parent, size = 38) {
  if (!tablet) return [finishVillage(parent)]
  const zones = new Map()
  for (const obj of [...parent.children]) {
    const key = Math.floor(obj.position.x / size) + ',' + Math.floor(obj.position.z / size)
    if (!zones.has(key)) {
      const target = new T.Group()
      parent.add(target)
      zones.set(key, target)
    }
    zones.get(key).add(obj)
  }
  return Array.from(zones.values(), finishVillage)
}
export function finishVillage(g) {
  const uv = []
  const el = V(),
    size = V(),
    orientation = new T.Quaternion(),
    tr = V()
  g.updateWorldMatrix(true, true)
  const inv = g.matrixWorld.clone().invert()
  const mat = new T.Matrix4()
  g.traverse((m) => {
    if (!m.isMesh) return
    const id = samples.get(m.material.color.getHex()) ?? -1
    const { position, uv: src, normal } = m.geometry.attributes
    const type = m.geometry.type
    mat.multiplyMatrices(inv, m.matrixWorld).decompose(tr, orientation, size)
    const cylinder = type === 'CylinderGeometry'
    const radius = cylinder
      ? Math.max(m.geometry.parameters.radiusTop, m.geometry.parameters.radiusBottom)
      : 0
    const unit = [3.22, 2.57, 1.78, 2.54, 1.1, 1.61, 1, 1, 1.47][id] || 1
    for (let i = 0; i < position.count; i++) {
      if (id < 0) {
        uv.push(0, 0, -1)
        continue
      }
      let u, v
      if (id === surfaces.pane && src) {
        u = src.getX(i)
        v = 1 - src.getY(i)
      } else if (cylinder && src) {
        u = src.getX(i) * Math.max(1, Math.round((tau * radius * size.x) / unit))
        v = ((1 - src.getY(i)) * size.y) / unit
      } else if (type === 'BoxGeometry') {
        el.fromBufferAttribute(position, i).multiply(size)
        const x = Math.abs(normal.getX(i)) > 0.6,
          y = Math.abs(normal.getY(i)) > 0.6
        u = (x ? el.z : el.x) / unit
        v = (y ? el.z : -el.y) / unit
        if (id === surfaces.cedar && Math.abs(y ? size.z : size.y) < Math.abs(x ? size.z : size.x))
          [u, v] = [v, u]
      } else {
        el.fromBufferAttribute(position, i).applyMatrix4(mat)
        u = (el.x + 0.61 * el.z) / unit
        v = (-el.y + 0.29 * el.z) / unit
      }
      uv.push(u, v, id)
    }
  })
  const obj = bake(g, getMaterial())
  const attr = new T.Float32BufferAttribute(uv, 3)
  if (attr.count !== obj.geometry.attributes.position.count) throw new Error('Surface layout mismatch')
  obj.geometry.setAttribute('glazeUV', attr)
  cloudShade(obj.material)
  return obj
}
