// Rebuild the gameplay skeleton from the exported rig in Three's +Z forward frame.
// Uses the original atlas byte for byte. No cloud service or credit is needed.
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import assert from 'node:assert/strict'
globalThis.self = globalThis
// Node has no bitmap decoder. GLTFLoader only needs the vertex arrays here.
globalThis.createImageBitmap = async () => ({ width: 4096, height: 4096 })
const file = await readFile('models/RyukaRig.glb'),
  len = file.readUInt32LE(12)
const source = JSON.parse(file.toString('utf8', 20, len + 20)),
  v = source.bufferViews[source.images[0].bufferView]
const atlas = file.subarray(len + 28 + v.byteOffset, len + 28 + v.byteOffset + v.byteLength)
const { scene } = await new GLTFLoader()
  .setMeshoptDecoder(MeshoptDecoder)
  .parseAsync(file.buffer.slice(file.byteOffset, file.byteOffset + file.length), '')
let mesh
scene.traverse((o) => {
  if (o.isSkinnedMesh) mesh = o
})
const { position: p, uv, normal } = mesh.geometry.attributes
const tri = mesh.geometry.index.array,
  n = p.count
assert.equal(n, 47196, 'This fitting is specific to RyukaRig.glb')
assert.equal(source.images[0].mimeType, 'image/jpeg')
const pts = Array.from({ length: n }, (_, i) => new T.Vector3(-p.getZ(i), p.getY(i), p.getX(i)))
const nodes = [],
  joints = [],
  rest = [],
  inverse = [],
  side = []
function joint(name, point, parent) {
  const id = nodes.length
  nodes.push({ name, translation: point.map((x, i) => x - (rest[parent]?.[i] ?? 0)) })
  if (parent !== undefined) (nodes[parent].children ??= []).push(id)
  rest.push(point)
  joints.push(id)
  inverse.push(...new T.Matrix4().makeTranslation(...point.map((x) => -x)).elements)
  return id
}
const hip = joint('Waist', [0, 0.538, 0.04])
const head = joint('Head', [0, 0.813, 0.041], hip)
const at = (name) => mesh.skeleton.getBoneByName('mixamorig' + name).getWorldPosition(new T.Vector3())
for (const s of [-1, 1]) {
  const tag = s < 0 ? 'Right' : 'Left'
  const add = (name, x, y, z, parent = hip) => joint(tag + name, [x * s, y, z], parent)
  const arm = add('Arm', 0.07, 0.747, 0.036)
  const e = at(tag + 'ForeArm'),
    w = at(tag + 'Hand')
  const elbow = add('Elbow', Math.abs(e.z), e.y, e.x, arm)
  const hand = add('Hand', Math.abs(w.z), w.y, w.x, elbow)
  const leg = add('Thigh', 0.048, 0.538, 0.04)
  const knee = add('Knee', 0.05, 0.322, 0.036, leg)
  const foot = add('Boot', 0.055, 0.077, 0.025, knee)
  const scarf = add('Ribbon', 0.073, 0.675, -0.06),
    tip = add('RibbonTip', 0.126, 0.53, -0.085, scarf)
  const hair = add('Ponytail', 0.074, 0.802, -0.033)
  const train = add('Coat', 0.105, 0.539, 0.024)
  const pleat = add('Pleat', 0.053, 0.559, 0.037)
  side.push({ arm, elbow, hand, leg, knee, foot, scarf, tip, hair, train, pleat })
}
// Weld coincident vertices for connectivity only, leaving UV islands intact.
const weld = new Map(),
  ids = pts.map(({ x, y, z }, i) => {
    const k = [x, y, z].map((a) => Math.round(a * 12000)).join('/')
    if (!weld.has(k)) weld.set(k, i)
    return weld.get(k)
  })
const adj = Array.from({ length: n }, () => new Set())
for (let i = 0; i < tri.length; i += 3)
  for (let k = 0; k < 3; k++) {
    const a = ids[tri[i + k]],
      b = ids[tri[i + ((k + 1) % 3)]]
    if (a !== b) {
      adj[a].add(b)
      adj[b].add(a)
    }
  }
// Flood fill below cuts where the sleeves, legs and streamers separate.
function cut(h) {
  const group = new Int32Array(n).fill(-1),
    bounds = []
  for (const i of weld.values()) {
    if (pts[i].y >= h || group[i] !== -1) continue
    const box = new T.Box3(),
      q = [i]
    group[i] = bounds.length
    while (q.length) {
      const k = q.pop()
      box.expandByPoint(pts[k])
      for (const a of adj[k])
        if (pts[a].y < h && group[a] === -1) {
          group[a] = group[i]
          q.push(a)
        }
    }
    bounds.push(box)
  }
  return ids.map((i) => bounds[group[i]])
}
const upper = cut(0.701),
  lower = cut(0.52),
  border = cut(0.475)
const smooth = T.MathUtils.smoothstep
let weights = new Map()
for (const i of weld.values()) {
  const { x: X, y, z } = pts[i],
    x = Math.abs(X),
    b = side[+(X > 0)]
  const map = new Map()
  let remain = 1
  function assign(bone, f = 1) {
    if (f > 0 && remain > 0) map.set(bone, remain * f)
    remain *= 1 - f
  }
  const u = upper[i],
    l = lower[i]
  const arm = u ? u.min.y > 0.48 && u.max.z > 0.045 && u.min.z > 0 : x > 0.07 && z > 0.008 && y < 0.785
  const back = u ? u.min.y > 0.34 && u.max.z < 0.012 : z < 0.01 && x > 0.03 && y < 0.845
  if (arm) {
    const a = smooth(x, 0.054, 0.098) * (1 - smooth(y, 0.749, 0.787)) * smooth(z, -0.005, 0.025)
    assign(b.hand, 1 - smooth(y - 0.6 * (x - 0.194), 0.543, 0.582))
    assign(b.elbow, 1 - smooth(y - 0.67 * (x - 0.13), 0.618, 0.686))
    assign(b.arm, a)
  } else if (back) {
    // The two ends of the scarf share a seam with the ponytails at the shoulder.
    const t = 1 - smooth(y, 0.555, 0.615)
    assign(b.tip, 1 - smooth(y, 0.495, 0.567))
    assign(b.scarf, t)
    assign(b.hair, (1 - smooth(y, 0.78, 0.837)) * smooth(x, 0.021, 0.075))
    assign(head, smooth(y, 0.79, 0.822))
  } else if (l?.min.y < 0.02) {
    assign(b.foot, 1 - smooth(y, 0.055, 0.096))
    assign(b.knee, 1 - smooth(y, 0.286, 0.358))
    assign(b.leg, 1 - smooth(y, 0.49, 0.532))
  } else if (y < 0.57) {
    const trainPanel = border[i]?.min.y < 0.28
    assign(b.train, trainPanel ? 1 : smooth(x, 0.083, 0.123) * (1 - smooth(y, 0.467, 0.553)))
    assign(b.pleat, 1 - smooth(y, 0.47, 0.562))
  } else {
    assign(head, smooth(y, 0.802, 0.832))
  }
  assign(hip)
  weights.set(i, map)
}
// Relax weights across sewn seams, without blending across separate layers.
for (let k = 0; k < 5; k++) {
  const next = new Map()
  for (const [i, a] of weights) {
    const out = new Map()
    const blend = (src, f) => {
      for (const [j, w] of src) out.set(j, (out.get(j) || 0) + w * f)
    }
    blend(a, adj[i].size ? 0.43 : 1)
    for (const j of adj[i]) blend(weights.get(j), 0.57 / adj[i].size)
    next.set(i, out)
  }
  weights = next
}
const coord = new Float32Array(n * 3),
  norm = new Float32Array(n * 3),
  tex = new Float32Array(n * 2)
const indices = new Uint8Array(n * 4),
  values = new Float32Array(n * 4)
for (let i = 0; i < n; i++) {
  pts[i].toArray(coord, 3 * i)
  norm.set([-normal.getZ(i), normal.getY(i), normal.getX(i)], 3 * i)
  tex.set([uv.getX(i), uv.getY(i)], 2 * i)
  const w = [...weights.get(ids[i])].sort((a, b) => b[1] - a[1]).slice(0, 4)
  const sum = w.reduce((v, [, a]) => v + a, 0)
  assert(sum > 0.75)
  w.forEach(([j, a], k) => {
    indices[4 * i + k] = j
    values[4 * i + k] = a / sum
  })
}
// Plain glTF 2.0, so the game and DCC tools need no extra mesh decoder.
const chunks = [],
  bufferViews = [],
  accessors = []
let total = 0
function add(data) {
  const bytes = Buffer.from(data.buffer, data.byteOffset, data.byteLength)
  const id = bufferViews.push({ buffer: 0, byteOffset: total, byteLength: bytes.length }) - 1
  const pad = (4 - (bytes.length % 4)) % 4
  chunks.push(bytes, Buffer.alloc(pad))
  total += bytes.length + pad
  return id
}
function attribute(array, type, size, more = {}) {
  const componentType =
    array instanceof Float32Array
      ? 5126
      : array instanceof Uint8Array
        ? 5121
        : array instanceof Uint16Array
          ? 5123
          : 5125
  return (
    accessors.push({
      bufferView: add(array),
      componentType,
      type,
      count: array.length / size,
      ...more,
    }) - 1
  )
}
const bounds = new T.Box3().setFromPoints(pts)
const attributes = {
  POSITION: attribute(coord, 'VEC3', 3, { min: bounds.min.toArray(), max: bounds.max.toArray() }),
  NORMAL: attribute(norm, 'VEC3', 3),
  TEXCOORD_0: attribute(tex, 'VEC2', 2),
  JOINTS_0: attribute(indices, 'VEC4', 4),
  WEIGHTS_0: attribute(values, 'VEC4', 4),
}
const name = 'Ryuka'
const gltf = {
  asset: { ...source.asset, generator: 'Asteria / Tripo' },
  scene: 0,
  scenes: [{ nodes: [0, nodes.length] }],
  nodes: [...nodes, { name, mesh: 0, skin: 0 }],
  meshes: [
    {
      name,
      primitives: [{ attributes, indices: attribute(new Uint16Array(tri), 'SCALAR', 1), material: 0 }],
    },
  ],
  skins: [
    { skeleton: 0, joints, inverseBindMatrices: attribute(new Float32Array(inverse), 'MAT4', 16) },
  ],
  materials: source.materials,
  textures: [{ source: 0 }],
  images: [{ bufferView: add(atlas), mimeType: 'image/jpeg' }],
  accessors,
  bufferViews,
  buffers: [{ byteLength: total }],
}
const body = Buffer.from(JSON.stringify(gltf)),
  pad = Buffer.alloc((4 - (body.length % 4)) % 4, 32)
const header = Buffer.alloc(20),
  bin = Buffer.alloc(8)
header.write('glTF')
header.writeUInt32LE(2, 4)
header.writeUInt32LE(28 + body.length + pad.length + total, 8)
header.writeUInt32LE(body.length + pad.length, 12)
header.write('JSON', 16)
bin.writeUInt32LE(total)
bin.write('BIN\0', 4)
await mkdir('assets', { recursive: true })
await writeFile('assets/Ryuka.glb', Buffer.concat([header, body, pad, bin, ...chunks]))
console.log(name, n, 'vertices', tri.length / 3, 'triangles', nodes.length, 'joints', total, 'bytes')
