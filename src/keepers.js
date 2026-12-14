import { tau, sin, cos, group, rock, pole, ball, ring, sweep, loft, glow } from './art.js'
import { height } from './land.js'
import { singer } from './singers.js'
import { finish } from './tailor.js'
const snow = '#fff3db',
  gold = '#ffc857',
  teal = '#26cacc',
  dark = '#282038',
  rose = '#ffa1a1',
  rust = '#df7531',
  navy = '#374373'
export const keepers = [
  {
    x: -43,
    z: 24.6,
    name: '白狐のハク',
    place: '西の離宮',
    phrase: '西風が教えてくれた歌だよ。きみの鈴でも鳴らしてみて。',
    ending: '風の便りは、きっと遠くのきみにも届くよ。',
    notes: [0, 1, 2, 1],
    accent: '#d54443',
  },
  {
    x: 39,
    z: -22.6,
    name: '海獣のミオ',
    place: '東の石門',
    phrase: '波が引くたび、貝殻が歌うの。潮騒の続きを聴かせて。',
    ending: 'ほら、波の向こうからも返事が聞こえる。',
    notes: [2, 0, 1, 3, 2],
    accent: '#159dbe',
  },
  {
    x: 19,
    z: 41.8,
    name: '小梟のルウ',
    place: '麦風の里',
    phrase: 'あの風車は空の楽譜なんだ。帆が二度まわる間の音を覚えたかい？',
    ending: '夜が来ても、もうこの歌を忘れない。',
    notes: [1, 3, 2, 0, 2, 1],
    accent: '#7b4abe',
  },
]
function star(g, x, y, z, s, c = gold) {
  rock(g, c, x, y, z, s, s * 1.71, s * 0.49)
  rock(g, c, x, y, z, s * 1.45, s * 0.59, s * 0.48)
}
function pendant(g, accent) {
  const wrap = ball(g, accent, 0, 0.43, 0.028, 0.299, 0.115, 0.28)
  wrap.rotation.z = 0.066
  for (const s of [-1, 1])
    ball(g, accent, 0.077 * s, 0.37, 0.282, 0.109, 0.052, 0.036).rotation.z = s * 0.41
  ring(g, gold, 0, 0.374, 0.329, 0.062, 0.012)
  ball(g, gold, 0, 0.303, 0.329, 0.056, 0.057, 0.05)
  pole(g, dark, [-0.029, 0.287, 0.373], [0.026, 0.287, 0.373], 0.006)
  star(g, 0, 0.379, 0.336, 0.033, teal)
}
function fox(g, body, head, moving) {
  ball(body, snow, 0, 0.275, 0, 0.286, 0.305, 0.266)
  ball(head, snow, 0, 0.036, 0, 0.368, 0.301, 0.325)
  for (const s of [-1, 1]) {
    ball(body, snow, s * 0.145, 0.143, 0.137, 0.092, 0.162, 0.109)
    ball(body, '#f5d9be', s * 0.14, 0.049, 0.206, 0.095, 0.064, 0.121)
    ball(body, snow, s * 0.222, 0.11, -0.022, 0.11, 0.117, 0.143)
    const e = group(head, s * 0.214, 0.202, 0)
    e.rotation.z = -s * 0.27
    loft(
      e,
      snow,
      [
        [0, -0.023, 0, 0.135, 0.112],
        [0, 0.084, 0, 0.15, 0.106],
        [s * 0.016, 0.236, 0.009, 0.072, 0.061],
        [s * 0.028, 0.329, 0.023, 0.004, 0.005],
      ],
      15
    )
    loft(
      e,
      '#fcaaa0',
      [
        [0, 0.036, 0.079, 0.081, 0.041],
        [s * 0.01, 0.11, 0.094, 0.089, 0.029],
        [s * 0.024, 0.269, 0.064, 0.001, 0.001],
      ],
      12
    )
    for (let i = 0; i < 3; i++) {
      const q = group(head, s * 0.266, -0.024 + i * 0.051, 0.133)
      q.rotation.z = -s * (1.9 - i * 0.31)
      loft(
        q,
        snow,
        [
          [0, -0.022, 0, 0.071, 0.069],
          [0, 0.047, 0, 0.068, 0.058],
          [0, 0.161, 0, 0.001, 0.001],
        ],
        10
      )
    }
    ball(head, snow, s * 0.058, -0.058, 0.284, 0.101, 0.079, 0.061)
    sweep(
      head,
      rust,
      [
        [s * 0.238, 0.104, 0.224],
        [s * 0.181, 0.127, 0.267],
        [s * 0.113, 0.122, 0.303],
      ],
      0.014
    )
  }
  ball(head, dark, 0, -0.02, 0.352, 0.037, 0.022, 0.019)
  star(head, 0, 0.166, 0.293, 0.048, '#d34141')
  const tail = group(g, -0.18, 0.106, -0.12)
  loft(tail, '#fa9851', [
    [0, 0, 0, 0.091, 0.085],
    [-0.17, 0.1, -0.086, 0.15, 0.139],
    [-0.26, 0.256, -0.108, 0.166, 0.178],
    [-0.333, 0.394, -0.14, 0.141, 0.149],
  ])
  loft(tail, snow, [
    [-0.329, 0.347, -0.129, 0.153, 0.15],
    [-0.339, 0.514, -0.137, 0.113, 0.12],
    [-0.268, 0.65, -0.099, 0.071, 0.071],
    [-0.153, 0.766, -0.081, 0.003, 0.005],
  ])
  finish(tail)
  moving.push((t) => {
    tail.rotation.z = 0.25 + 0.27 * sin(t * 3)
    tail.rotation.x = -0.39 + 0.21 * sin(t * 2)
  })
}
function seal(g, b, h, moving) {
  const fur = '#89d7ef'
  ball(b, fur, 0, 0.264, -0.163, 0.338, 0.28, 0.461)
  ball(b, snow, 0, 0.259, 0.116, 0.269, 0.256, 0.211)
  ball(h, fur, 0, 0, 0, 0.404, 0.317, 0.338)
  ball(h, snow, 0, -0.099, 0.138, 0.365, 0.215, 0.224)
  for (const s of [-1, 1]) {
    ball(h, snow, s * 0.062, -0.049, 0.315, 0.09, 0.071, 0.071)
    for (let j = 0; j < 3; j++)
      sweep(
        h,
        '#988395',
        [
          [s * 0.091, -0.059, 0.359],
          [s * 0.219, -0.063 + j * 0.02, 0.363],
          [s * 0.362, -0.11 + j * 0.052, 0.364],
        ],
        0.003
      )
    const fin = group(g, s * 0.224, 0.26, 0.048)
    ball(fin, fur, s * 0.124, -0.098, 0.016, 0.213, 0.086, 0.126).rotation.z = -s * 0.6
    finish(fin)
    moving.push((t) => (fin.rotation.z = s * (0.19 + 0.31 * sin(t * 3.61 + s))))
    ball(b, fur, s * 0.124, 0.106, -0.514, 0.136, 0.061, 0.263).rotation.y = -s * 0.82
    for (let j = 0; j < 4; j++)
      ball(
        h,
        '#5b93cc',
        s * (0.225 + j * 0.033),
        0.176 - j * 0.021,
        0.196 - j * 0.023,
        0.027 - j * 0.002
      )
  }
  ball(h, navy, 0, -0.004, 0.383, 0.039, 0.025, 0.021)
  const cap = group(h, 0.076, 0.289, 0.06)
  cap.rotation.z = -0.28
  for (let i = 0; i < 5; i++) {
    const a = (tau * i) / 5
    ball(cap, snow, 0.061 * cos(a), 0.013, 0.061 * sin(a), 0.064, 0.026, 0.037).rotation.y = -a
  }
  ball(cap, gold, 0, 0.048, 0, 0.043)
}
function owl(g, b, h, moving) {
  ball(b, '#817cb7', 0, 0.269, 0, 0.302, 0.309, 0.277)
  ball(b, snow, 0, 0.242, 0.125, 0.237, 0.232, 0.178)
  ball(h, navy, 0, 0.04, 0, 0.393, 0.356, 0.332)
  for (const s of [-1, 1]) {
    const wing = group(g, s * 0.26, 0.412, 0)
    for (let j = 0; j < 4; j++)
      ball(
        wing,
        j % 2 ? navy : '#706ca1',
        s * 0.036,
        -0.13,
        0.119 - j * 0.074,
        0.103,
        0.199,
        0.079
      ).rotation.z = s * 0.21
    finish(wing)
    moving.push((t) => (wing.rotation.z = s * (0.1 + 0.13 * sin(t * 2.4))))
    const horn = group(h, s * 0.265, 0.238, -0.028)
    horn.rotation.z = -s * 0.62
    loft(
      horn,
      navy,
      [
        [0, 0, 0, 0.133, 0.112],
        [0, 0.156, 0, 0.088, 0.069],
        [0, 0.239, 0, 0.003, 0.007],
      ],
      10
    )
    ball(h, snow, s * 0.157, -0.009, 0.218, 0.219, 0.221, 0.128)
    ring(h, gold, s * 0.148, 0.016, 0.335, 0.125, 0.012)
    for (let j = 0; j < 3; j++) ball(b, gold, s * (0.06 + j * 0.047), 0.052, 0.177, 0.036, 0.053, 0.082)
    for (let j = 0; j < 3; j++)
      rock(b, '#9689ac', s * (0.052 + j * 0.041), 0.217, 0.306 - j * 0.015, 0.016, 0.041, 0.017)
  }
  rock(h, '#ff9b28', 0, -0.048, 0.348, 0.039, 0.077, 0.051)
  star(h, 0, 0.217, 0.302, 0.044)
}
export function villagers(scene) {
  return keepers.map(({ x, z, accent }, index) => {
    const y = height(x, z)
    const root = group(scene, x, y, z),
      body = group(root),
      h = group(root, 0, 0.646, 0.017),
      head = group(h),
      eyes = [],
      moving = []
    ;[fox, seal, owl][index](root, body, head, moving)
    pendant(body, accent)
    const d = [0.297, 0.324, 0.353][index]
    for (const s of [-1, 1]) {
      const e = group(h, s * 0.15, 0.013, d)
      e.rotation.y = s * 0.24
      const r = index === 2 ? 1.46 : 1
      ball(e, dark, 0, 0, 0, 0.055 * r, 0.075 * r, 0.03)
      ball(e, index === 2 ? gold : '#2bb7c6', 0, -0.026 * r, 0.012, 0.046 * r, 0.043 * r, 0.023)
      ball(e, dark, 0, 0.012, 0.028, 0.025 * r, 0.046 * r, 0.012)
      ball(e, '#ffffff', -0.014, 0.028 * r, 0.044, 0.014 * r)
      ball(e, '#ffffff', 0.019, -0.029 * r, 0.039, 0.006 * r)
      finish(e, false)
      eyes.push(e)
      ball(head, rose, s * 0.225, -0.061, d - 0.026, 0.045, 0.016, 0.018)
      if (index !== 2)
        sweep(
          head,
          dark,
          [
            [0, -0.06, 0.355],
            [s * 0.031, -0.086, 0.357],
            [s * 0.062, -0.071, 0.349],
          ],
          0.005
        )
    }
    finish(head)
    finish(body)
    const animate = singer(root, index)
    const glint = glow(root, 0xffde6a, 0, 1.46, 0, 0.61)
    const mark = group(root, 0, 1.46, 0)
    ring(mark, gold, 0, 0, 0, 0.126, 0.013)
    star(mark, 0, 0, 0, 0.065)
    finish(mark)
    let face = 0
    function update(t, dt, pos, active, done, beat) {
      animate(t, active, beat)
      const d = Math.hypot(pos.x - x, pos.z - z)
      const angle = active ? 0 : d < 7 ? Math.atan2(pos.x - x, pos.z - z) : 0.57 * sin(t * 0.72 + index)
      face += Math.atan2(sin(angle - face), cos(angle - face)) * (1 - Math.exp(-dt * 5))
      root.rotation.y = face
      h.rotation.z = 0.103 * sin(t * 1.53 + index)
      h.rotation.x = 0.12 * sin(t * 1.79) + 0.02
      h.position.y =
        0.646 + 0.019 * sin(t * 3.35) + Math.max(sin(t * 4.63), 0) * (active ? 0.066 : 0.008)
      eyes.forEach(
        (e) => (e.scale.y = 0.059 + 0.941 * Math.min(1, Math.abs(((t + index) % 3.7) - 0.128) * 10))
      )
      moving.forEach((f) => f(t))
      mark.visible = glint.visible = !done && !active
      glint.position.y = mark.position.y = 1.475 + 0.086 * sin(t * 2.12)
      mark.rotation.y = t * 1.63
    }
    return { root, update }
  })
}
