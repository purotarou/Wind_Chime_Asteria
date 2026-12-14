import { group, box, tube, ball, ring } from './art.js'

const S = '#f3ead6',
  S2 = '#e2d2ae',
  G = '#e2b542',
  L = '#1e4db7',
  C = '#b7633a',
  T = '#33e0d0'

// Lancet window: gold frame plus turquoise glass, rounded pointed cap
function win(g, x, y, z, w, h) {
  box(g, G, x, y, z + 0.05, w + 0.45, h + 0.4, 0.1)
  ball(g, G, x, y + h / 2 + 0.2, z + 0.05, (w + 0.45) / 2, w * 0.95, 0.05)
  box(g, T, x, y, z + 0.1, w, h, 0.1)
  ball(g, T, x, y + h / 2, z + 0.1, w / 2, w * 0.9, 0.04)
}

// Tower: body, cornice, corner buttresses, lancets, drum, lapis roof, finial
function tower(p, x, z, w, y0, h, rh, seg, dh, fin) {
  const g = group(p, x, 0, z),
    r = w * 0.62,
    c = h + dh,
    rb = c + 0.55
  box(g, S, 0, (y0 + h) / 2, 0, w, h - y0, w)
  if (!y0) box(g, S2, 0, 0.6, 0, w + 1, 1.2, w + 1)
  box(g, S2, 0, h, 0, w + 0.7, 0.6, w + 0.7)
  box(g, G, 0, h - 0.9, 0, w + 0.3, 0.25, w + 0.3)
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      const bh = (h - y0) * 0.7
      box(g, S2, (sx * w) / 2, y0 + bh / 2, (sz * w) / 2, 0.9, bh, 0.9)
      tube(g, C, (sx * w) / 2, y0 + bh + 0.8, (sz * w) / 2, 0, 0.55, 1.6, 6)
    }
  for (let y = y0 + 3; y < h - 5; y += 6)
    for (const wx of w > 4 ? [-w * 0.22, w * 0.22] : [0]) win(g, wx, y + 1.6, w / 2, 0.9, 3)
  tube(g, S, 0, h + 0.3 + dh / 2, 0, r * 0.7, r * 0.7, dh, seg)
  tube(g, G, 0, c + 0.4, 0, r * 1.04, r * 1.04, 0.3, seg)
  tube(g, L, 0, rb + rh / 2, 0, 0, r, rh, seg)
  for (const f of [0.3, 0.6])
    tube(g, G, 0, rb + rh * f, 0, r * (1 - f - 0.05) + 0.08, r * (1 - f + 0.05) + 0.08, rh * 0.1, seg)
  ball(g, G, 0, rb + rh + 0.1, 0, 0.4, 0.4, 0.4)
  tube(g, C, 0, rb + rh + fin / 2, 0, 0, 0.22, fin, 6)
}

export function towers(parent) {
  const g = group(parent)

  // Skyline: [x, z, width, baseY, topY, roofH, segments, drumH, finialH]; x mirrored
  const rows = [
    [0, -11, 7, 11, 30, 11.05, 8, 2, 2.4],
    [7, -4.5, 3.2, 11, 20, 7, 6, 2.5, 2.2],
    [7, -18.5, 3.2, 11, 17, 6, 8, 2, 2.2],
    [16.5, 2, 5, 0, 24, 10.5, 8, 3, 2.2],
    [17.5, -12, 5, 0, 19, 9, 6, 2, 2.2],
    [19, -20, 4, 0, 26, 9, 12, 2.5, 2.2],
  ]
  for (const [x, z, w, y0, h, rh, sg, dh, fin] of rows)
    for (const s of x ? [-1, 1] : [1]) tower(g, s * x, z, w, y0, h, rh, sg, dh, fin)

  // Halo behind the great spire
  ring(g, G, 0, 36, -15, 6.5, 0.2, 48)
  ring(g, '#ffe08a', 0, 36, -15.6, 5.2, 0.12, 40)

  // Hero doorway surround: clear opening x -3..3, y 0..7
  for (const s of [-1, 1]) {
    box(g, S, s * 3.6, 3.5, 0.65, 1.1, 7, 1.2)
    box(g, G, s * 3.6, 0.3, 0.75, 1.5, 0.6, 1.4)
    box(g, G, s * 3.6, 7.15, 0.7, 1.4, 0.3, 1.3)
    for (let k = 0; k < 7; k++) {
      const hg = 3 * (1 - (k / 7) ** 2),
        y = 7.3 + k * 0.55
      box(g, k % 2 ? S2 : S, (s * (hg + 4.15)) / 2, y, 0.65, 4.15 - hg, 0.55, 1)
      box(g, G, s * (hg + 0.1), y, 1.2, 0.2, 0.55, 0.3)
    }
  }
  box(g, G, 0, 10.6, 0.65, 1.3, 0.9, 0.7)
  win(g, 0, 8.7, 0.32, 1.2, 2)

  // Arcaded facade tiers, flanking bays
  for (const s of [-1, 1]) {
    for (const px of [5.1, 8, 10.7]) box(g, S, s * px, 5.25, 0.65, 0.6, 10.5, 1.2)
    box(g, G, s * 7.65, 7.65, 0.55, 7.1, 0.3, 1)
    for (const bx of [6.55, 9.35]) {
      win(g, s * bx, 3.8, 0.32, 1.5, 3.2)
      win(g, s * bx, 9, 0.32, 0.8, 1.2)
    }
    // Low side wing with lapis roof
    box(g, S, s * 13, 4.5, -9.5, 3, 9, 21)
    box(g, G, s * 13, 9.1, -9.5, 3.6, 0.3, 21.6)
    box(g, L, s * 13, 9.95, -9.5, 3.4, 1.4, 21.4)
    win(g, s * 13, 4.5, 1, 0.8, 3.2)
  }
  box(g, G, 0, 10.75, 0.6, 22.6, 0.4, 1)

  // Stepped gable with lapis crown
  ;[
    [18, 11, 6, 1.6],
    [13, 17, 4, 1.4],
    [8, 21, 3.5, 1.2],
  ].forEach(([w, b, h, d]) => {
    box(g, S, 0, b + h / 2, 0.2, w, h, d)
    box(g, G, 0, b + h, 0.2, w + 0.6, 0.35, d + 0.4)
  })
  tube(g, L, 0, 27.95, 0.2, 0, 5.2, 7, 8)
  tube(g, C, 0, 32.2, 0.2, 0, 0.22, 2, 6)
  ball(g, G, 0, 31.4, 0.2, 0.4, 0.4, 0.4)
  for (const s of [-1, 1]) {
    box(g, S2, s * 9.3, 13, 0.2, 1.2, 4, 1.2)
    tube(g, L, s * 9.3, 16.25, 0.2, 0, 0.9, 2.5, 6)
    ball(g, G, s * 9.3, 17.7, 0.2, 0.3, 0.3, 0.3)
  }

  // Gold clock rose window
  ball(g, T, 0, 14, 1, 2.6, 2.6, 0.1)
  ring(g, G, 0, 14, 1.05, 2.75, 0.22, 40)
  ring(g, G, 0, 14, 1.12, 1.7, 0.1, 32)
  box(g, G, 0, 14, 1.1, 0.12, 3.4, 0.1)
  box(g, G, 0, 14, 1.1, 3.4, 0.12, 0.1)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    ball(g, G, Math.cos(a) * 2.25, 14 + Math.sin(a) * 2.25, 1.2, 0.14, 0.14, 0.1)
  }
  box(g, G, 0, 14.8, 1.25, 0.22, 1.7, 0.1)
  box(g, G, 0.6, 14, 1.25, 1.2, 0.28, 0.1)
  ball(g, G, 0, 14, 1.3, 0.35, 0.35, 0.15)
}
