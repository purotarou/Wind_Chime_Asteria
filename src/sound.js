// Original pentatonic score, synthesized at interaction time.
let ac,
  output,
  music,
  effects,
  score,
  wind,
  filter,
  buffer,
  master,
  step = 0,
  nextBeat = 0,
  lastStep = 0,
  lastBird = 0
let enabled = true,
  evening = false,
  night = false
export const levels = { score: 75, effects: 75 }
const loudness = (key) => (levels[key] / 75) ** 1.45
export function sceneMusic(moon, warm) {
  night = moon
  evening = warm
}
export function volume(key, value) {
  if (!(key in levels) || !Number.isFinite(value)) return
  levels[key] = Math.max(0, Math.min(100, Math.round(value)))
  if (ac) (key === 'score' ? score : effects).gain.setTargetAtTime(loudness(key), ac.currentTime, 0.043)
  try {
    localStorage.setItem('asteria:mix', JSON.stringify(levels))
  } catch {}
}
try {
  const saved = JSON.parse(localStorage.getItem('asteria:mix'))
  for (const key of Object.keys(levels)) {
    const n = saved?.[key]
    if (Number.isInteger(n) && n >= 0 && n <= 100) levels[key] = n
  }
} catch {}
try {
  enabled = localStorage.asteriaSound !== 'off'
} catch {}
const hz = (n) => 440 * 2 ** ((n - 69) / 12)
export function start() {
  if (!enabled) return
  if (ac) {
    if (ac.state === 'suspended') ac.resume()
    return
  }
  if (!window.AudioContext) return
  ac = new AudioContext()
  output = ac.createGain()
  output.gain.value = 0.78
  const limiter = ac.createDynamicsCompressor()
  limiter.threshold.value = -21
  limiter.knee.value = 14
  limiter.ratio.value = 4
  limiter.attack.value = 0.009
  limiter.release.value = 0.34
  master = ac.createGain()
  master.gain.value = 0.87
  output.connect(limiter)
  limiter.connect(master)
  master.connect(ac.destination)
  effects = ac.createGain()
  effects.gain.value = loudness('effects')
  effects.connect(output)
  score = ac.createGain()
  score.gain.value = loudness('score')
  score.connect(output)
  music = ac.createGain()
  music.gain.value = 0.65
  music.connect(score)
  const echo = ac.createDelay(),
    feedback = ac.createGain(),
    wet = ac.createGain()
  echo.delayTime.value = 0.396
  feedback.gain.value = 0.32
  wet.gain.value = 0.22
  music.connect(echo)
  echo.connect(feedback)
  feedback.connect(echo)
  echo.connect(wet)
  wet.connect(score)
  buffer = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  wind = ac.createGain()
  wind.gain.value = 0.042
  filter = ac.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 680
  const source = ac.createBufferSource()
  source.buffer = buffer
  source.loop = true
  source.connect(filter)
  filter.connect(wind)
  wind.connect(effects)
  source.start()
  nextBeat = ac.currentTime + 0.1
}
export const audible = () => enabled
export function toggle() {
  enabled = !enabled
  try {
    localStorage.asteriaSound = enabled ? 'on' : 'off'
  } catch {}
  if (enabled) start()
  if (output) output.gain.setTargetAtTime(enabled ? 0.78 : 0, ac.currentTime, 0.04)
  if (enabled) chime([76, 81])
}
function chord(root, delay) {
  const t = ac.currentTime + delay
  for (const [offset, stereo] of [
    [0, -0.36],
    [7, 0.35],
    [12, 0.09],
  ]) {
    const o = ac.createOscillator(),
      env = ac.createGain(),
      pan = ac.createStereoPanner()
    pan.pan.value = stereo
    o.type = 'triangle'
    o.frequency.value = hz(root + offset)
    o.detune.value = stereo * 8
    env.gain.setValueAtTime(0.0001, t)
    env.gain.linearRampToValueAtTime(0.024, t + 0.87)
    env.gain.exponentialRampToValueAtTime(0.0001, t + 4.65)
    o.connect(env)
    env.connect(pan)
    pan.connect(music)
    o.start(t)
    o.stop(t + 4.68)
  }
}
function note(n, delay, duration, vol, bright = 0, dest = music) {
  if (!ac || !enabled) return
  const t = ac.currentTime + delay
  for (const [ratio, amp] of [
    [1, 1],
    [2, 0.24],
    [3.01, 0.096],
    [4.18, bright],
  ]) {
    if (!amp) continue
    const osc = ac.createOscillator(),
      env = ac.createGain()
    osc.frequency.value = hz(n) * ratio
    const end = t + duration / Math.sqrt(ratio)
    env.gain.setValueAtTime(0.00001, t)
    env.gain.exponentialRampToValueAtTime(amp * vol, t + 0.016)
    env.gain.exponentialRampToValueAtTime(0.00001, end)
    const pan = ac.createStereoPanner()
    pan.pan.value = Math.max(-0.43, Math.min(0.43, (n - 65) * 0.014))
    osc.connect(env)
    env.connect(pan)
    pan.connect(dest)
    osc.start(t)
    osc.stop(end + 0.04)
  }
}
export function chime(notes, spacing = 0.095, vol = 0.14) {
  notes.forEach((n, i) => note(n, i * spacing, 2.5, vol * 0.79, 0.15, effects))
}
export function rustle(vol = 0.09, f = 1150, d = 0.16) {
  if (!ac || !enabled) return
  const t = ac.currentTime,
    s = ac.createBufferSource(),
    g = ac.createGain(),
    b = ac.createBiquadFilter()
  s.buffer = buffer
  b.type = 'bandpass'
  b.frequency.value = f
  b.Q.value = 0.63
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + d)
  s.connect(b)
  b.connect(g)
  g.connect(effects)
  s.start(t, Math.random())
  s.stop(t + d)
}
const sequence = [
  76, 79, 81, 0, 83, 0, 81, 79, 76, 0, 74, 71, 69, 0, 0, 0, 71, 74, 76, 0, 79, 81, 86, 0, 83, 0, 79, 0,
  81, 0, 0, 0, 88, 86, 83, 81, 79, 0, 76, 74, 76, 79, 81, 0, 71, 0, 0, 0, 69, 71, 74, 76, 79, 0, 76, 0,
  74, 0, 71, 0, 69, 0, 0, 0,
]
// A breathy upper voice answers the harp. Each phrase has its own attack,
// slight scoop and slow vibrato, with a longer release after sunset.
function flute(n, delay, len, level) {
  const t = ac.currentTime + delay
  const osc = ac.createOscillator(),
    harm = ac.createOscillator()
  const organ = ac.createGain(),
    shade = ac.createGain(),
    pan = ac.createStereoPanner()
  const lfo = ac.createOscillator(),
    vibrato = ac.createGain()
  lfo.frequency.value = 4.81
  vibrato.gain.setValueAtTime(0, t)
  vibrato.gain.linearRampToValueAtTime(7.4, t + 0.38)
  lfo.connect(vibrato)
  shade.gain.value = 0.164
  osc.connect(organ)
  harm.connect(shade)
  shade.connect(organ)
  pan.pan.value = 0.286 * Math.sin(n)
  organ.connect(pan)
  pan.connect(music)
  organ.gain.setValueAtTime(0.00001, t)
  organ.gain.linearRampToValueAtTime(level, t + 0.13)
  organ.gain.linearRampToValueAtTime(level * 0.62, t + len * 0.59)
  organ.gain.exponentialRampToValueAtTime(0.00001, t + len + 0.46)
  for (const [i, o] of [osc, harm].entries()) {
    vibrato.connect(o.detune)
    o.frequency.setValueAtTime(hz(n) * (i + 1) * 0.982, t)
    o.frequency.exponentialRampToValueAtTime(hz(n) * (i + 1), t + 0.096)
    o.start(t)
    o.stop(t + len + 0.5)
  }
  lfo.start(t)
  lfo.stop(t + len + 0.51)
}
const refrain = [76, 79, 83, 81, 79, 76, 72, 74, 79, 76, 74, 72, 69, 71, 74, 0]
const twilight = [79, 81, 76, 74, 72, 76, 81, 79, 76, 74, 71, 67, 69, 74, 76, 0]
export function audioTick(speed, flying, walking, water, quiet, count, contact = false) {
  if (!ac || !enabled || ac.state !== 'running') return
  const t = ac.currentTime
  wind.gain.setTargetAtTime(
    0.049 + 0.014 * Math.sin(t * 0.61) + (flying ? 0.16 : 0) + (water ? 0.055 : 0),
    t,
    0.34
  )
  filter.frequency.setTargetAtTime(480 + speed * 73 + Math.sin(t * 0.54) * 102, t, 0.6)
  music.gain.setTargetAtTime(quiet ? 0.27 : 0.72, t, 0.45)
  if (t > nextBeat - 0.12) {
    if (nextBeat < t) nextBeat = t
    const i = step % 64,
      a = nextBeat - t,
      base = [45, 41, 48, 43, 45, 41, 43, 45][i >> 3]
    if (step % 8 === 0) {
      note(base, a, 4.8, 0.112)
      chord(base + 12, a)
    }
    if (step % 2 === 0) note(base + [12, 19, 24, 19][(step >> 1) % 4], a, 2, 0.057)
    const phrase = Math.floor(step / 64) % 3
    if (sequence[i] && phrase !== 2) {
      if (night) {
        note(sequence[i] + (i % 3 === 1 ? 12 : 0), a, 3.73, 0.055, 0.074)
      } else note(sequence[i], a, 2.9, evening ? 0.066 : 0.089, 0.024)
    }
    if (i % 4 === 0 && (phrase !== 0 || evening || night)) {
      const n = (evening ? twilight : refrain)[i >> 2]
      if (n && (!night || i % 8 === 0))
        flute(
          n + (night ? -12 : 0),
          a,
          night ? 2.96 : i % 16 === 12 ? 1.46 : 1.14,
          evening ? 0.036 : night ? 0.028 : 0.029
        )
    }
    if (flying && i % 4 === 3) note(base + 26, a, 1.81, 0.034, 0.036)
    if (night && i % 16 === 15) note(base + 38, a, 4.11, 0.035, 0.062)
    if (count >= 2 && i % 4 === 1) note(base + 31, a, 1.8, 0.034)
    step++
    nextBeat += night ? 0.448 : evening ? 0.407 : 0.389
  }
  if (walking && speed > 1 && (water ? t - lastStep > 0.39 : contact && t - lastStep > 0.129)) {
    lastStep = t
    rustle(0.098, water ? 1600 : 620)
    rustle(0.05, water ? 2200 : 2600, 0.084)
  }
  if (t - lastBird > 9 && !quiet && !night) {
    lastBird = t + Math.random() * 6
    for (let i = 0; i < 3; i++) {
      const o = ac.createOscillator(),
        g = ac.createGain(),
        a = t + i * 0.17
      o.frequency.setValueAtTime(1900 + i * 290, a)
      o.frequency.exponentialRampToValueAtTime(3550 - i * 120, a + 0.076)
      g.gain.setValueAtTime(0.00001, a)
      g.gain.linearRampToValueAtTime(0.017, a + 0.03)
      g.gain.exponentialRampToValueAtTime(0.00001, a + 0.12)
      o.connect(g)
      g.connect(effects)
      o.start(a)
      o.stop(a + 0.14)
    }
  }
}
export function resumeAudio() {
  if (ac && enabled && ac.state === 'suspended' && !document.hidden) ac.resume().catch(() => {})
}
export function suspendAudio() {
  if (ac) ac.suspend()
}

// Used by the local gameplay capture script. No microphone or external inputs.
export function scoreTrack() {
  start()
  const bus = ac.createMediaStreamDestination()
  const gain = ac.createGain()
  gain.gain.value = 2.2
  master.connect(gain)
  gain.connect(bus)
  return bus.stream.getAudioTracks()[0]
}

// The garden's harp is in the foreground. An octave and a short stereo echo
// decay separately, leaving room for quick notes and chords.
export function pluck(midi, bass = false) {
  if (!ac || !enabled) return
  note(midi, 0, bass ? 3.61 : 2.7, bass ? 0.079 : 0.164, 0.045, effects)
  note(midi + 12, 0.009, 1.54, bass ? 0.028 : 0.049, 0.019, effects)
  note(midi, 0.282, 2.43, bass ? 0.012 : 0.026, 0.026, effects)
  if (!bass) rustle(0.021, 3400, 0.072)
}
