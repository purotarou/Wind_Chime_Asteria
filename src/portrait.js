import { T, C, paint, mesh, cos, sin, tau, ball, group, rock, loft, sweep } from './art.js'
import { dusk, amber } from './skytime.js'
import { finish, ornament, outline } from './tailor.js'
import { comb } from './flow.js'

// Draw the character's own facial UVs at three stages of an eyelid blink.
// Measurements are millimetres in head-local space. The mesh carries the
// silhouette, cheek volume, jaw and bridge of the nose from every angle.
function expression(open, pose) {
  return paint(open === 1 || pose ? 1024 : 512, (c, n) => {
    c.translate(n * 0.5, n * 0.5)
    c.scale(n / 440, n / 440)
    const shape = (path, fill, stroke, width = 1) => {
      const p = new Path2D(path)
      if (fill) {
        c.fillStyle = fill
        c.fill(p)
      }
      if (stroke) {
        c.strokeStyle = stroke
        c.lineWidth = width
        c.stroke(p)
      }
    }
    const gradient = (a, b, stops) => {
      const g = c.createLinearGradient(0, a, 0, b)
      for (const [k, col] of stops) g.addColorStop(k, col)
      return g
    }
    const oval = (x, y, w, h, col) => {
      c.fillStyle = col
      c.beginPath()
      c.ellipse(x, y, w, h, 0, 0, tau)
      c.fill()
    }
    const blush = (x, y, w, h, ink) => {
      c.save()
      c.translate(x, y)
      c.scale(w, h)
      const g = c.createRadialGradient(0, 0, 0, 0, 0, 1)
      g.addColorStop(0, ink)
      g.addColorStop(1, 'rgba(255,142,133,0)')
      c.fillStyle = g
      c.fillRect(-1, -1, 2, 2)
      c.restore()
    }
    c.lineJoin = c.lineCap = 'round'
    c.fillStyle = gradient(-20, 210, [
      [0, '#ffc8b1'],
      [0.14, '#ffe1ca'],
      [0.36, '#ffead8'],
      [0.85, '#ffe6d1'],
      [1, '#fac3b3'],
    ])
    c.fillRect(-220, -220, 440, 440)
    for (const side of [-1, 1]) {
      c.save()
      c.scale(side, 1)
      blush(112, 93, 63, 29, '#ff787474')
      blush(93, 27, 70, 49, '#df6c6747')
      // Watercolour hatching fades away towards the temple.
      for (let j = 0; j < 4; j++)
        shape('M' + (92 + j * 8) + ' ' + (95 - j * 0.91) + 'l3 -6', null, '#cf685c75', 1.63)
      shape('M36 -23 Q84 -53 133 -29 Q91 -45 44 -19 Q36 -17 36 -23', '#92596b')
      shape('M45 -26 Q84 -48 121 -33', null, '#bb7681', 1.2)
      if (pose) blush(106, 87, 69, 29, '#f9516144')
      c.translate(82, 41)
      if (pose === 'smile') {
        shape(
          'M-47 16 Q-15 -32 41 -7 L53 -12 L47 -3 L59 -3 Q52 3 45 5 L53 11 Q43 10 34 5 Q-9 -17 -44 17Z',
          '#321f38'
        )
        shape('M-37 -1 Q-18 -20 8 -17', null, '#b56d78', 1.78)
        shape('M12 16 Q32 21 41 12', null, '#d1857a', 1.55)
        oval(33, 11, 3.6, 2.4, '#fff8ea')
        c.restore()
        continue
      }
      if (!open) {
        shape('M-45 6 Q-5 26 47 2 L56 -3 Q52 6 47 8 Q50 8 56 7 Q52 13 43 14 Q-7 32 -45 6', '#412335')
        shape('M-35 1 Q-4 10 32 1', null, '#d68579', 1.6)
        c.restore()
        continue
      }
      // The aperture closes independently of the pupil.
      const top = 9 - 45 * open,
        mid = 24 - 36 * open
      const outline =
        'M-51 ' +
        mid +
        ' Q-13 ' +
        (top - 13) +
        ' 48 ' +
        (top + 14) +
        ' Q47 30 19 39 Q-5 47 -32 34 Q-47 25 -51 ' +
        mid
      c.save()
      c.clip(new Path2D(outline))
      c.fillStyle = gradient(-33, 41, [
        [0, '#87708b'],
        [0.36, '#e3d9e3'],
        [0.47, '#fffdf4'],
        [1, '#fff9f4'],
      ])
      c.fillRect(-63, -55, 130, 110)
      c.translate(-4, 0)
      oval(0, 2, 35.2, 43, '#1f1b37')
      const iris = gradient(-31, 41, [
        [0, '#201837'],
        [0.29, '#2a2a53'],
        [0.54, '#095674'],
        [0.71, '#009d9b'],
        [0.84, '#39dec9'],
        [1, '#cbffe5'],
      ])
      oval(0, 1, 32, 40, iris)
      oval(0, -6, 15.8, 26, '#181a3d')
      oval(0, -9, 10, 19, '#1d203d')
      shape('M-28 11 Q0 39 28 11 Q7 50 -20 28Z', '#63f6dd85')
      for (let i = -8; i <= 8; i++) {
        const a = i * 0.152,
          r = 25 + sin(i * 51) * 4
        shape(
          'M' + sin(a) * r + ' ' + cos(a) * (r + 5) + ' l' + sin(a) * 2 + ' ' + cos(a) * 4,
          null,
          '#ecffce8e',
          1.45
        )
      }
      oval(-side * 12, -15, 9.3, 8.6, '#fffef1')
      oval(-side * 22, -5, 2.7, 2.6, '#ffffff')
      oval(side * 21, 16, 5, 4.8, '#f2fff2')
      oval(side * 13, 23, 2.3, 2, '#fffcbe')
      shape('M2 9 L3 14 L8 15 L3 16 L2 22 L1 16 L-4 15 L1 14Z', '#ebffcc')
      c.restore()
      const liner =
        'M-52 ' +
        (mid + 9) +
        ' Q-16 ' +
        (top - 29) +
        ' 42 ' +
        (top + 3) +
        ' Q51 ' +
        (top + 7) +
        ' 60 ' +
        (top - 4) +
        ' Q57 ' +
        (top + 7) +
        ' 50 ' +
        (top + 10) +
        ' L61 ' +
        (top + 8) +
        ' Q58 ' +
        (top + 15) +
        ' 50 ' +
        (top + 17) +
        ' L41 20 Q38 ' +
        (top + 15) +
        ' 35 ' +
        (top + 11) +
        ' Q-13 ' +
        (top - 9) +
        ' -52 ' +
        (mid + 9)
      shape(liner, '#2c1b32')
      shape('M-46 ' + (mid - 3) + ' Q-11 ' + (top - 24) + ' 26 ' + (top - 4), null, '#67415b', 1.1)
      shape('M26 36 Q35 32 40 24 Q38 34 26 36', '#6d3942')
      shape('M39 30 l5 1 -8 3', '#8a4947')
      shape('M-32 ' + (top - 3) + ' Q-1 ' + (top - 17) + ' 24 ' + (top - 11), null, '#bd777d', 1.5)
      c.restore()
    }
    blush(0, 93, 20, 12, '#f6917e58')
    shape('M0 85 l3 9 -5 1', '#dd887e')
    oval(-1, 85, 2.4, 1.75, '#fffefa')
    blush(0, 142, 30, 10, '#db6f6336')
    if (pose === 'wave') {
      shape('M-25 131 Q-1 135 25 130 Q18 152 0 152 Q-18 151 -25 131', '#9b434f', '#883d4b', 1.57)
      shape('M-16 144 Q-3 136 15 144 Q-1 158 -16 144', '#ff9288')
      shape('M-20 132 Q1 135 19 131 Q14 137 -1 137 Q-15 136 -20 132', '#fff9ea')
      return
    }
    if (pose === 'smile') {
      shape('M-31 130 Q-3 148 30 129', null, '#a74348', 2.94)
      shape('M-8 146 Q-2 147 6 145', null, '#fffbec', 2.1)
      return
    }
    shape('M-26 136 Q-22 134 -18 137 Q-7 142 -3 141 M2 141 Q14 141 24 134', null, '#913e47', 2.45)
    shape('M-5 147 Q1 148 6 146', null, '#fffbec', 2)
  })
}

function faceMesh(head) {
  const profiles = [
    [-0.206, 0.005, 0.126, 0.007],
    [-0.198, 0.039, 0.105, 0.039],
    [-0.169, 0.096, 0.064, 0.099],
    [-0.124, 0.15, 0.035, 0.153],
    [-0.077, 0.183, 0.02, 0.179],
    [-0.023, 0.194, 0.006, 0.197],
    [0.04, 0.197, 0, 0.2],
    [0.103, 0.181, -0.01, 0.19],
    [0.16, 0.14, -0.02, 0.158],
    [0.212, 0.051, -0.025, 0.04],
  ]
  const pos = [],
    uv = [],
    idx = [],
    col = [],
    columns = 96,
    steps = 5
  const color = C('#ffdbbf')
  for (let j = 0; j < (profiles.length - 1) * steps; j++) {
    const row = Math.floor(j / steps),
      k = j / steps - row
    const [y, w, o, d] = profiles[row].map((v, i) => v + (profiles[row + 1][i] - v) * k)
    for (let i = 0; i <= columns; i++) {
      const a = (tau * i) / columns,
        x = sin(a) * w
      const nose = Math.exp(-Math.pow(x / 0.021, 2) - Math.pow((y + 0.087) / 0.034, 2)) * 0.011
      const z = o + cos(a) * d + (cos(a) > 0 ? nose : 0)
      pos.push(x, y, z)
      uv.push(cos(a) > 0 ? 0.5 + x / 0.44 : 0.018, 0.5 + y / 0.44)
      col.push(color.r, color.g, color.b)
      const l = j * (columns + 1) + i
      if (i && j) idx.push(l - columns - 2, l - columns - 1, l, l - columns - 2, l, l - 1)
    }
  }
  const g = new T.BufferGeometry()
  for (const [a, arr, n] of [
    ['position', pos, 3],
    ['uv', uv, 2],
    ['color', col, 3],
  ])
    g.setAttribute(a, new T.Float32BufferAttribute(arr, n))
  g.setIndex(idx)
  g.computeVertexNormals()
  const maps = [expression(0), expression(0.44), expression(1)]
  const mat = new T.MeshBasicMaterial({ map: maps[2] })
  mat.onBeforeCompile = (s) => {
    s.uniforms.dusk = dusk
    s.uniforms.amber = amber
    s.vertexShader =
      'varying vec3 faceNormal;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nfaceNormal=normalMatrix*normal;'
      )
    s.fragmentShader =
      'varying vec3 faceNormal;uniform float dusk,amber;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
   vec3 n=normalize(faceNormal);
   float k=smoothstep(-.43,-.28,dot(n,normalize(vec3(-.55,.38,.74))));
   outgoingLight*=mix(vec3(.91,.72,.77),vec3(1.),k);
   outgoingLight*=mix(vec3(1.),vec3(1.012,.913,.865),smoothstep(0.,1.,amber));
   outgoingLight*=mix(vec3(1.),vec3(.79,.73,.95),smoothstep(0.,1.,dusk));
   #include <opaque_fragment>
   `
      )
  }
  const face = mesh(head, g, mat)
  face.receiveShadow = false
  outline(head, face)
  return (stage) => {
    if (stage === 3) maps[3] ??= expression(0, 'smile')
    if (stage === 4) maps[4] ??= expression(1, 'wave')
    mat.map = maps[stage]
    return mat.map
  }
}

const ivory = '#fff5f1',
  lavender = '#d7d0ec',
  pearl = '#f5ecf8',
  gold = '#ffbe52'
// A smooth tapered lock with an elliptical section. Orient its broad side
// around the skull, including where a lock crosses the parting.
function lock(g, pigment, rows, rotate = 0) {
  const samples = []
  for (let i = 0; i < rows.length - 1; i++) {
    const p = rows[i - 1] || rows[i],
      q = rows[i],
      r = rows[i + 1],
      s = rows[i + 2] || r
    for (let j = 0; j < 4; j++) {
      const t = j / 4
      const point = q.map(
        (v, k) =>
          0.5 *
          (2 * v +
            (-p[k] + r[k]) * t +
            (2 * p[k] - 5 * v + 4 * r[k] - s[k]) * t * t +
            (-p[k] + 3 * v - 3 * r[k] + s[k]) * t * t * t)
      )
      point[3] = Math.max(0.0006, point[3])
      point[4] = Math.max(0.0006, point[4])
      samples.push(point)
    }
  }
  samples.push(rows.at(-1))
  const strand = loft(g, pigment, samples, 14)
  const arr = strand.geometry.attributes.position
  for (let i = 0; i < arr.count; i++) {
    const [x, y, z] = samples[Math.floor(i / 14)]
    const dx = arr.getX(i) - x,
      dz = arr.getZ(i) - z
    arr.setXYZ(i, x + dx * cos(rotate) + dz * sin(rotate), y, z - dx * sin(rotate) + dz * cos(rotate))
  }
  strand.geometry.computeVertexNormals()
}

export function portrait(head) {
  const g = group(head)
  ball(g, '#b8b3da', 0, 0.034, -0.072, 0.224, 0.25, 0.202, 38)
  ball(g, ivory, 0, 0.138, -0.035, 0.224, 0.169, 0.218, 38)
  comb(g)
  for (const s of [-1, 1]) {
    ball(g, '#ffdac1', 0.193 * s, -0.05, 0.01, 0.033, 0.053, 0.036)
    // Temple locks frame the cheek. Leave a gap around the earrings.
    lock(
      g,
      lavender,
      [
        [s * 0.146, -0.292, -0.029, 0.001, 0.001],
        [s * 0.216, -0.133, -0.043, 0.071, 0.041],
        [s * 0.22, 0.049, -0.04, 0.073, 0.031],
        [s * 0.17, 0.18, -0.048, 0.101, 0.05],
        [s * 0.086, 0.257, -0.075, 0.053, 0.034],
        [0, 0.293, -0.05, 0.028, 0.016],
      ],
      s * 1.56
    )
    lock(
      g,
      pearl,
      [
        [s * 0.182, -0.247, 0.041, 0.001, 0.001],
        [s * 0.224, -0.101, 0.046, 0.066, 0.034],
        [s * 0.207, 0.09, 0.054, 0.075, 0.037],
        [s * 0.152, 0.206, 0.042, 0.086, 0.049],
        [s * 0.053, 0.282, 0.005, 0.048, 0.031],
        [0, 0.301, -0.02, 0.013, 0.012],
      ],
      s * 1.21
    )
    lock(
      g,
      ivory,
      [
        [s * 0.143, -0.336, 0.164, 0.001, 0.001],
        [s * 0.184, -0.267, 0.151, 0.032, 0.023],
        [s * 0.204, -0.137, 0.123, 0.053, 0.037],
        [s * 0.197, 0.03, 0.121, 0.052, 0.032],
        [s * 0.166, 0.14, 0.116, 0.052, 0.036],
        [s * 0.084, 0.257, 0.061, 0.053, 0.027],
        [s * 0.01, 0.301, -0.01, 0.017, 0.016],
      ],
      s * 0.67
    )
    lock(
      g,
      pearl,
      [
        [s * 0.175, -0.303, 0.166, 0.001, 0.001],
        [s * 0.206, -0.249, 0.124, 0.019, 0.011],
        [s * 0.223, -0.14, 0.103, 0.023, 0.016],
        [s * 0.225, 0.042, 0.082, 0.032, 0.021],
        [s * 0.172, 0.172, 0.086, 0.044, 0.027],
        [s * 0.109, 0.227, 0.083, 0.037, 0.025],
      ],
      s * 0.93
    )
    sweep(
      g,
      gold,
      [
        [s * 0.229, 0.042, 0.092],
        [s * 0.241, 0.122, 0.002],
        [s * 0.183, 0.19, -0.096],
        [s * 0.13, 0.21, -0.16],
      ],
      0.009
    )
    const blossom = group(g, 0.245 * s, 0.049, 0.082)
    blossom.rotation.y = s * 1.05
    for (let j = 0; j < 5; j++) {
      const q = group(blossom)
      q.rotation.z = (tau * j) / 5
      ball(q, gold, 0, 0.037, 0, 0.021, 0.033, 0.009, 12)
      ball(q, '#d13348', 0, 0.035, 0.009, 0.018, 0.029, 0.008, 12)
      ball(q, '#ff9c76', 0, 0.025, 0.016, 0.007, 0.014, 0.004, 9)
    }
    ball(blossom, gold, 0, 0, 0.019, 0.019)
    rock(blossom, '#3af2dd', 0, 0, 0.035, 0.012, 0.016, 0.011)
    sweep(
      blossom,
      gold,
      [
        [0.008, -0.028, 0],
        [0, -0.088, 0.014],
        [-0.012, -0.112, 0.027],
      ],
      0.003
    )
    ball(blossom, ivory, -0.012, -0.108, 0.027, 0.009)
    rock(blossom, '#1899a1', -0.012, -0.14, 0.028, 0.012, 0.031, 0.012)
    ornament(g, s)
  }
  // Deliberately asymmetric bangs, parting above the right eye.
  lock(
    g,
    pearl,
    [
      [-0.149, -0.021, 0.155, 0.001, 0.001],
      [-0.156, 0.04, 0.14, 0.041, 0.029],
      [-0.134, 0.149, 0.123, 0.055, 0.052],
      [-0.071, 0.245, 0.082, 0.069, 0.042],
      [0.006, 0.29, 0.017, 0.054, 0.018],
      [0.019, 0.301, -0.009, 0.018, 0.011],
    ],
    -0.58
  )
  lock(
    g,
    ivory,
    [
      [0.17, -0.057, 0.156, 0.001, 0.001],
      [0.15, 0.034, 0.155, 0.041, 0.029],
      [0.132, 0.12, 0.144, 0.058, 0.034],
      [0.098, 0.211, 0.117, 0.072, 0.033],
      [0.065, 0.273, 0.05, 0.061, 0.025],
      [0.016, 0.303, -0.023, 0.027, 0.01],
    ],
    0.61
  )
  lock(
    g,
    lavender,
    [
      [0.036, 0.017, 0.212, 0.001, 0.001],
      [0.074, 0.089, 0.19, 0.051, 0.028],
      [0.064, 0.175, 0.162, 0.059, 0.02],
      [0.031, 0.261, 0.092, 0.049, 0.026],
      [0.025, 0.294, 0.007, 0.026, 0.011],
    ],
    0.28
  )
  lock(
    g,
    ivory,
    [
      [0.108, 0.009, 0.206, 0.001, 0.001],
      [0.103, 0.078, 0.198, 0.035, 0.029],
      [0.107, 0.16, 0.162, 0.05, 0.027],
      [0.084, 0.235, 0.103, 0.034, 0.022],
      [0.035, 0.29, 0.033, 0.04, 0.011],
      [0.014, 0.303, -0.017, 0.012, 0.007],
    ],
    0.37
  )
  lock(
    g,
    ivory,
    [
      [-0.115, 0.003, 0.198, 0.001, 0.001],
      [-0.079, 0.055, 0.201, 0.045, 0.035],
      [-0.054, 0.151, 0.174, 0.079, 0.047],
      [-0.034, 0.236, 0.113, 0.071, 0.036],
      [0.01, 0.291, 0.031, 0.052, 0.018],
      [0.023, 0.306, -0.03, 0.018, 0.004],
    ],
    -0.22
  )
  lock(g, pearl, [
    [-0.051, 0.011, 0.237, 0.001, 0.001],
    [-0.018, 0.058, 0.228, 0.045, 0.025],
    [0.019, 0.145, 0.195, 0.068, 0.029],
    [0.026, 0.227, 0.123, 0.067, 0.028],
    [0.017, 0.29, 0.042, 0.046, 0.018],
    [0.009, 0.307, -0.029, 0.011, 0.007],
  ])
  lock(g, ivory, [
    [-0.018, -0.043, 0.224, 0.001, 0.001],
    [0.026, 0.031, 0.222, 0.032, 0.017],
    [0.05, 0.121, 0.204, 0.044, 0.028],
    [0.051, 0.207, 0.148, 0.051, 0.024],
    [0.02, 0.28, 0.068, 0.029, 0.014],
    [0.013, 0.305, -0.016, 0.012, 0.009],
  ])
  sweep(
    g,
    ivory,
    [
      [0.017, 0.277, 0.011],
      [0.053, 0.349, -0.024],
      [0.151, 0.354, -0.055],
      [0.19, 0.318, -0.082],
    ],
    0.009
  )
  // Wrap a narrow highlight around the crown, broken by the hair parting.
  const hair = finish(g)
  hair.receiveShadow = false
  const geom = hair.geometry,
    { position, color } = geom.attributes
  for (let i = 0; i < position.count; i++) {
    if (color.getZ(i) < 0.65 || color.getX(i) < 0.4) continue
    const x = position.getX(i),
      y = position.getY(i),
      z = position.getZ(i)
    const h = Math.min(1, Math.max(0, (0.19 - y) * 2.2))
    color.setXYZ(
      i,
      color.getX(i) * (1 - 0.18 * h),
      color.getY(i) * (1 - 0.15 * h),
      color.getZ(i) * (1 + 0.075 * h)
    )
  }
  const blink = faceMesh(head)
  return (t, pose) => {
    if (pose === 'smile') return blink(3)
    if (pose === 'wave') return blink(4)
    const b = Math.min(Math.abs((t % 5.31) - 2.315), Math.abs((t % 7.62) - 4.96))
    return blink(b < 0.042 ? 0 : b < 0.08 ? 1 : 2)
  }
}
