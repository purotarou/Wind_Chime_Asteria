import { pi, group, box, panel, pole, rock, tube, ring } from './art.js'

const wood = '#674344',
  beam = '#92543d',
  stone = '#bcb7ac',
  chalk = '#fff0cb',
  gold = '#ffcd64',
  pane = '#243c64'

// Projecting upper storey with a half-timbered gable and small flower galleries.
export function lodge(g, i) {
  const roof = ['#e35d3e', '#218396', '#456898', '#bb4b3a'][i % 4]
  box(g, stone, 0, -0.95, 0, 6.29, 2.62, 5.03)
  box(g, chalk, 0, 2.62, 0, 6.04, 4.61, 4.8)
  box(g, chalk, 0, 3.84, 0, 6.28, 2.28, 5)
  for (const y of [0.41, 2.56, 2.87, 4.86]) box(g, wood, 0, y, 0, 6.46, 0.183, 5.16)
  const rise = 2.63,
    slope = Math.atan2(rise, 3.61)
  for (const s of [-1, 1]) {
    box(g, roof, s * 1.804, 6.08, 0, 4.56, 0.26, 5.96).rotation.z = -s * slope
    box(g, wood, s * 3.56, 4.68, 0, 0.16, 0.25, 5.98)
    const end = group(g, 0, 0, 2.51 * s)
    if (s < 0) end.rotation.y = pi
    panel(end, chalk, [
      [-3.17, 4.89, 0],
      [3.17, 4.89, 0],
      [0, 7.32, 0],
    ])
    for (const sign of [-1, 1]) {
      box(end, wood, sign * 1.8, 6.08, 0.47, 4.59, 0.28, 0.18).rotation.z = -sign * slope
      box(end, gold, sign * 1.8, 6.13, 0.57, 4.59, 0.04, 0.032).rotation.z = -sign * slope
      for (const r of [1, 3]) box(end, beam, sign * r, 2.56, 0.026, 0.15, 4.71, 0.2)
      pole(end, beam, [sign * 0.65, 4.93, 0.04], [sign * 1.75, 6.08, 0.04], 0.107, 0.11, 4)
      for (const y of [1.5, 3.86]) {
        box(end, pane, 1.93 * sign, y, 0.051, 1.08, 1.34, 0.088)
        box(end, gold, 1.93 * sign, y, 0.104, 0.059, 1.36, 0.04)
        box(end, wood, 1.93 * sign, y + 0.108, 0.105, 1.16, 0.069, 0.055)
        box(end, beam, 1.93 * sign, y - 0.71, 0.185, 1.41, 0.16, 0.43)
      }
      const side = group(g, 3.145 * s, 0, 1.14 * sign)
      side.rotation.y = (s * pi) / 2
      box(side, wood, 0, 2.97, 0, 0.16, 3.8, 0.06)
      box(side, pane, 0, 3.87, 0, 0.84, 1.27, 0.1)
      box(side, gold, 0, 3.87, 0.064, 0.045, 1.29, 0.04)
    }
    tube(end, pane, 0, 5.89, 0.036, 0.49, 0.49, 0.129, 12).rotation.x = pi / 2
    ring(end, gold, 0, 5.89, 0.114, 0.487, 0.048, 16)
    rock(end, gold, 0, 5.89, 0.14, 0.113, 0.418, 0.05)
  }
  box(g, wood, 0, 7.46, 0, 0.36, 0.34, 6.29)
  box(g, stone, 1.91, 6.45, -1.34, 0.69, 2.87, 0.78)
  box(g, wood, 1.91, 7.86, -1.34, 0.93, 0.24, 1.01)
  box(g, wood, 0, 1.32, 2.48, 1.44, 2.46, 0.27)
  box(g, beam, 0, 1.27, 2.62, 1.16, 2.12, 0.081)
  rock(g, gold, 0.38, 1.23, 2.697, 0.083, 0.085, 0.061)
  box(g, roof, 0, 2.66, 2.98, 2.83, 0.147, 1.27).rotation.x = 0.34
  for (let j = 0; j < 3; j++) box(g, stone, 0, 0.22 - j * 0.14, 2.69 + j * 0.33, 1.9, 0.23, 0.46)
  for (const s of [-1, 1]) {
    box(g, wood, s * 1.94, 3.2, 2.88, 1.51, 0.33, 0.42)
    for (let j = 0; j < 6; j++)
      rock(
        g,
        j % 2 ? '#ffaaa1' : '#65b83f',
        s * 1.94 + (j - 2.5) * 0.22,
        3.41 + 0.052 * (j % 2),
        2.93,
        0.189,
        0.148,
        0.184
      )
    pole(g, beam, [s * 0.92, 1.99, 2.49], [s * 0.92, 2.49, 3.44], 0.081, 0.074, 5)
    rock(g, '#fff1ad', s * 0.96, 2.17, 3.32, 0.12, 0.22, 0.12)
  }
}
