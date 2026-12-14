import { lens } from './lens.js'
import { icon } from './ui.js'
import { chime, rustle } from './sound.js'
import './studio.css'

export function studio({ render, scene, cam, player, view, targetView, toggleTime }) {
  const optics = lens(render, scene, cam)
  const capture = document.getElementById('capture')
  const controls = document.createElement('div')
  controls.id = 'studio'
  controls.innerHTML = `
 <div id="framing">
  <button data-mode="natural" class="chosen">そのまま</button>
  <button data-mode="smile">微笑み</button>
  <button data-mode="wave">手を振る</button>
  <button data-mode="scenery">風景</button>
 </div>
 <div id="tools">
   <button id="hour" aria-label="時刻を切り替える" title="時刻 [T]"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="5"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/></svg></button>
   <button id="adjust" aria-label="カメラの調整" title="カメラの調整" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 6h5m5 0h8M3 12h11m5 0h2M3 18h3m5 0h10"/><circle cx="10.5" cy="6" r="2.3"/><circle cx="16.5" cy="12" r="2.3"/><circle cx="8.5" cy="18" r="2.3"/></svg></button>
 </div>
 <div id="settings" hidden>
 <label>高さ<input aria-label="カメラの高さ" id="rise" type="range" min="0.3" max="2.55" step="0.01" value="1.5"></label>
 <label>画角<input aria-label="画角" id="angle" type="range" min="21" max="78" step="1" value="53"></label>
 <label>ぼかし<input aria-label="背景のぼかし" id="defocus" type="range" min="0" max="100" step="1" value="0"></label>
 <button id="resetFrame">構図を戻す</button>
 </div>
 <div id="print" role="status"></div>`
  capture.append(controls)
  const button = (id) => document.getElementById(id)
  const rise = button('rise'),
    angle = button('angle'),
    blur = button('defocus'),
    settings = button('settings'),
    adjust = button('adjust')
  const modes = [...controls.querySelectorAll('button[data-mode]')]
  let mode = 'natural',
    initial = {},
    enabled = false,
    focus = 2,
    shutter
  function frame(preset) {
    mode = preset
    for (const b of modes) {
      const selected = b.dataset.mode === mode
      b.classList.toggle('chosen', selected)
      b.setAttribute('aria-pressed', selected)
    }
    const portrait = mode === 'smile' || mode === 'wave'
    if (portrait) {
      const a = player.root.rotation.y - 0.29
      Object.assign(targetView, {
        yaw: view.yaw + Math.atan2(Math.sin(a - view.yaw), Math.cos(a - view.yaw)),
        pitch: 0.012,
        zoom: 2.21,
      })
      rise.value = 1.503
      angle.value = innerWidth < innerHeight ? 43 : 32
      blur.value = 64
    } else {
      Object.assign(targetView, initial.view)
      rise.value = initial.height
      angle.value = initial.fov
      blur.value = 0
    }
    player.photo(mode, initial.time)
  }
  for (const b of modes)
    b.onclick = () => {
      frame(b.dataset.mode)
      chime([83], 0.08, 0.039)
    }
  function panel(visible) {
    settings.hidden = !visible
    adjust.setAttribute('aria-expanded', visible)
  }
  adjust.onclick = () => panel(settings.hidden)
  button('hour').onclick = toggleTime
  button('resetFrame').onclick = () => frame(mode)
  function enter(time, ready) {
    enabled = true
    initial = {
      time,
      view: { ...view },
      height: Math.min(1.57, 1.04 + view.zoom * 0.105),
      fov: Math.round(cam.fov),
    }
    for (const b of modes) b.disabled = !ready && ['smile', 'wave'].includes(b.dataset.mode)
    frame('natural')
    panel(false)
  }
  function exit() {
    enabled = false
    player.photo('exit')
    Object.assign(targetView, initial.view)
    optics.close()
  }
  function draw() {
    if (!enabled) return render.render(scene, cam)
    optics.draw(focus, Number(blur.value) / 100)
  }
  function save() {
    draw()
    const link = document.createElement('a')
    link.download = 'Asteria-' + Date.now() + '.png'
    link.href = render.domElement.toDataURL('image/png')
    link.click()
    rustle(0.14, 2100)
    const msg = button('print')
    msg.innerHTML = icon('star') + ' 写真を撮りました'
    msg.classList.add('snapped')
    clearTimeout(shutter)
    shutter = setTimeout(() => msg.classList.remove('snapped'), 1500)
  }
  return {
    enter,
    exit,
    save,
    draw,
    get height() {
      return Number(rise.value)
    },
    get fov() {
      return Number(angle.value)
    },
    get visible() {
      return mode !== 'scenery'
    },
    focus(d) {
      focus = d
    },
  }
}
