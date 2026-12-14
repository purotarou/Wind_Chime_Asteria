import { V, sin } from './art.js'
import { harp } from './harbor.js'
import { keepers } from './keepers.js'
import { pluck, start } from './sound.js'
import './lyre.css'

const names = ['ド', 'レ', 'ミ', 'ファ', 'ソ', 'ラ', 'シ', 'ド']
const palette = ['#ffb9a5', '#ffd495', '#ffe8a8', '#cbffbd', '#87ffe6', '#a3e2ff', '#ccbdff', '#ffc1e3']
const pitches = [60, 62, 64, 65, 67, 69, 71, 72]
const capacity = 32
export function readTune(raw) {
  if (!Array.isArray(raw)) return []
  return raw
    .slice(0, capacity)
    .filter(
      (pair) =>
        Array.isArray(pair) &&
        pair.length === 2 &&
        Number.isInteger(pair[0]) &&
        pair[0] >= 0 &&
        pair[0] < 8 &&
        Number.isFinite(pair[1]) &&
        pair[1] >= 0 &&
        pair[1] <= 3
    )
}
// Let the three phrases learned on the ground answer one another in the sky.
function canon() {
  const result = []
  for (const { notes } of keepers)
    notes.forEach((n, i) => result.push([[0, 1, 2, 4][n], i ? 0.317 : 0.741]))
  return [
    ...result,
    [4, 0.58],
    [5, 0.313],
    [4, 0.317],
    [2, 0.624],
    [1, 0.318],
    [0, 0.454],
    [4, 0.159],
    [7, 0.361],
  ]
}
export function lyre(cam, player, world, state, save, reset, fx, harmony) {
  const ui = document.createElement('div')
  ui.id = 'lyre'
  ui.hidden = true
  document.body.append(ui)
  const hud = document.getElementById('hud')
  ui.innerHTML = `<button id="lyreExit">演奏を終える　×</button>
 <div class="scoreboard">
 <strong>天風の竪琴</strong>
 <p></p>
 <div id="strings">${names.map((name, i) => '<button style="--glint:' + palette[i] + '" aria-label="' + (i === 7 ? '高いド' : name) + '"><span>' + name + '</span><kbd>' + (i + 1) + '</kbd></button>').join('')}</div>
 <div id="take"><button id="listen"></button><button id="record"></button><button id="together"></button></div></div>`
  const info = ui.querySelector('p'),
    keys = [...ui.querySelectorAll('#strings button')]
  const get = (id) => ui.querySelector('#' + id)
  const play = get('listen'),
    record = get('record'),
    together = get('together')
  const flash = Array(8).fill(0)
  let active = false,
    recording = false,
    arranged = false,
    startAt = 0,
    age = 0,
    voices = [],
    draft = [],
    next = 0,
    elapsed = 0
  function status(message = '') {
    play.disabled = !!recording || (!state.tune.length && !voices.length)
    play.textContent = voices.length
      ? '■　停止'
      : '▷　私の曲' + (state.tune.length ? ' (' + state.tune.length + ')' : '')
    record.disabled = voices.length > 0
    record.textContent = recording ? '■　保存' : '●　' + (state.tune.length ? '録り直す' : '録音')
    record.classList.toggle('working', recording)
    together.disabled = state.songs.length !== 3 || recording || voices.length > 0
    together.textContent =
      state.songs.length === 3 ? '♫　風の合奏' : '島の歌 ' + state.songs.length + ' / 3'
    info.textContent =
      message ||
      (recording
        ? '録音中　' + draft.length + ' / ' + capacity + ' 音'
        : state.songs.length === 3
          ? '好きな音を重ねよう。島の歌で合奏もできます。'
          : '自由に弾いてみよう。三つの島の歌を覚えると合奏できます。')
  }
  function open() {
    active = true
    ui.hidden = false
    hud.hidden = true
    player.root.visible = false
    player.floatShadow(false)
    reset()
    age = 0
    recording = false
    voices = []
    draft = []
    status()
  }
  function stopRecord() {
    recording = false
    if (draft.length) {
      state.tune = draft.slice()
      save()
      status('「私の曲」に ' + state.tune.length + ' 音を残しました')
    } else status('音がないので、曲は変更していません')
    draft = []
  }
  function close() {
    if (!active) return
    if (recording) stopRecord()
    ui.hidden = true
    hud.hidden = false
    player.root.visible = true
    voices = []
    active = false
    reset()
  }
  function sound(i, manual = true) {
    if (!active) return
    start()
    const now = performance.now() / 1000
    if (manual && recording) {
      const gap = draft.length ? Math.min(3, now - startAt) : 0
      draft.push([i, +gap.toFixed(3)])
      startAt = now
      if (draft.length === capacity) stopRecord()
      else status()
    }
    pluck(pitches[i])
    world.device.strike(i)
    fx.burst(V(harp.x + (i - 3.5) * 0.31, harp.y + 2.01 + i * 0.074, harp.z + 0.04), palette[i], 7)
    flash[i] = 0.31
    keys[i].classList.add('playing')
  }
  function begin(duet) {
    if (recording) return
    if (voices.length) {
      voices = []
      status()
      return
    }
    if (duet && state.songs.length !== 3) return
    if (!duet && !state.tune.length) return
    next = elapsed = 0
    voices = duet ? canon() : state.tune.slice()
    arranged = duet
    if (duet) harmony(false)
    status(duet ? '風の合奏　・　ハク、ミオ、ルウと一緒に' : '私の曲　・　再生中')
  }
  function capture() {
    if (voices.length) return
    if (recording) stopRecord()
    else {
      draft = []
      recording = true
      status()
    }
  }
  keys.forEach((button, i) => {
    button.onpointerdown = (e) => {
      e.preventDefault()
      sound(i)
    }
    button.onclick = (e) => {
      if (!e.detail) sound(i)
    }
  })
  play.onclick = () => begin(false)
  record.onclick = capture
  together.onclick = () => begin(true)
  get('lyreExit').onclick = close
  function key(code) {
    if (code === 'Escape' || code === 'KeyE') close()
    else if (code === 'KeyR') capture()
    else if (code === 'Space') begin(false)
    else if (/^Digit[1-8]$/.test(code)) sound(Number(code.slice(-1)) - 1)
  }
  function tick(dt) {
    age += dt
    const ratio = cam.aspect
    const offset = arranged && voices.length ? 0.55 * sin(age * 0.83) : 0.11 * sin(age * 0.43)
    cam.position.set(harp.x + offset, harp.y + 2.52, harp.z + Math.max(7.91, 4.37 / ratio))
    cam.lookAt(harp.x, harp.y + (innerHeight < 460 ? 1.89 : 2.24), harp.z)
    cam.fov = ratio < 0.9 ? 67 : 57
    cam.updateProjectionMatrix()
    for (let i = 0; i < 8; i++)
      if (flash[i] > 0) {
        flash[i] -= dt
        if (flash[i] <= 0) keys[i].classList.remove('playing')
      }
    if (!voices.length) return
    elapsed += dt
    while (next < voices.length && elapsed >= voices[next][1]) {
      const [n, d] = voices[next]
      elapsed -= d
      sound(n, false)
      if (arranged && [0, 4, 9, 15, 18, 20].includes(next)) {
        pluck([48, 48, 50, 53, 55, 48][[0, 4, 9, 15, 18, 20].indexOf(next)], true)
        fx.pulse(V(harp.x, harp.y + 0.36, harp.z), 0xf9f5b2, 6)
      }
      next++
    }
    if (next === voices.length && elapsed > 0.72) {
      voices = []
      if (arranged) {
        harmony(true)
        fx.burst(V(harp.x, harp.y + 4.91, harp.z), 0xffedaa, 97)
        status('島に夕映えが戻った　・　時刻の切り替えに夕景を追加')
      } else status('もう一度、弾いてみよう。')
    }
  }
  return {
    open,
    close,
    tick,
    key,
    get active() {
      return active
    },
    get playing() {
      return !!voices.length
    },
  }
}
