import { V } from './art.js'
import { keepers, villagers } from './keepers.js'

import { chime } from './sound.js'
import { icon } from './ui.js'
export function melody(scene, cam, state, save, reset, hud, fx) {
  const animals = villagers(scene),
    ui = document.createElement('div')
  const call = document.createElement('button')
  call.id = 'call'
  call.hidden = true
  document.getElementById('hud').append(call)
  document.body.append(ui)
  ui.id = 'music'
  ui.hidden = true
  ui.innerHTML = `<button id="leaveSong">${icon('cross')}</button><section><h2></h2><p></p>
 <div class="steps"></div>
 <div class="notes">${['ド', 'レ', 'ミ', 'ソ'].map((name, i) => '<button style="--note:' + ['#a13c40', '#186874', '#35588d', '#694381'][i] + '">' + icon('bell') + name + '<kbd>' + (i + 1) + '</kbd></button>').join('')}</div><button id="repeatSong">もう一度聴く</button><button id="songDone">旅に戻る</button></section>`
  const btns = [...ui.querySelectorAll('.notes button')],
    status = ui.querySelector('p'),
    steps = ui.querySelector('.steps')
  const leave = ui.querySelector('#leaveSong'),
    repeat = ui.querySelector('#repeatSong'),
    done = ui.querySelector('#songDone')
  const notes = [72, 74, 76, 79]
  let active = false,
    near = -1,
    current = -1,
    time = 0,
    index = 0,
    pattern = null,
    next = 0,
    phase = 'idle',
    hits = 0
  let noteAt = -10
  const light = (i) => {
    noteAt = time
    const b = btns[i]
    b.classList.remove('tone')
    void b.offsetWidth
    b.classList.add('tone')
    chime([notes[i]], 0.1, 0.2)
  }
  function close() {
    if (!active) return
    ui.hidden = true
    active = false
    document.getElementById('hud').hidden = false
    reset()
    chime([76, 72], 0.08, 0.06)
  }
  function play() {
    if (!active) return
    index = 0
    hits = 0
    phase = 'listen'
    next = time + 0.72
    repeat.hidden = true
    done.hidden = true
    status.textContent = keepers[current].phrase
    steps.innerHTML = pattern.map(() => '<span>・</span>').join('')
    ui.querySelector('.notes').classList.add('listening')
  }
  function open() {
    if (near < 0) return
    current = near
    active = true
    pattern = keepers[current].notes
    ui.hidden = false
    call.hidden = true
    document.getElementById('hud').hidden = true
    reset()
    ui.querySelector('h2').textContent = keepers[current].name
    play()
  }
  function answer(i) {
    if (phase === 'win') {
      light(i)
      return
    }
    if (phase !== 'echo') return
    light(i)
    if (pattern[hits] !== i) {
      phase = 'retry'
      next = time + 1.06
      status.textContent = '少し違うみたい。もう一度、ゆっくり聴いてみよう。'
      return
    }
    const cell = steps.children[hits++]
    cell.textContent = i + 1
    cell.classList.add('hit')
    if (hits !== pattern.length) return
    if (!state.songs.includes(current)) state.songs.push(current)
    save()
    phase = 'win'
    done.hidden = false
    repeat.hidden = false
    status.textContent = keepers[current].ending
    const p = animals[current].root.position.clone().add(V(0, 0.83, 0))
    fx.burst(p, 0xffde76, 45)
    fx.pulse(p)
    chime([60, 67, 72, 76, 79, 84], 0.125, 0.15)
    if (state.songs.length === 3) {
      status.textContent += '　三つの島の歌がそろった！'
      chime([72, 74, 76, 79, 81, 83, 86, 88, 91], 0.25, 0.115)
    }
  }
  function tick(t, dt, pos, enabled) {
    time = t
    let candidate = -1
    animals.forEach(({ root, update }, i) => {
      const d = root.position.distanceTo(pos)
      if (d < 2.93 && enabled) candidate = i
      update(
        t,
        dt,
        pos,
        active && current === i,
        state.songs.includes(i),
        active && current === i ? Math.sin(Math.PI * Math.min(1, (t - noteAt) / 0.34)) : 0
      )
    })
    if (candidate !== near && !active) {
      near = candidate
      if (near >= 0) call.innerHTML = '<kbd>F</kbd>　' + keepers[near].name + 'の歌'
    }
    call.hidden = active || near < 0
    if (!active) return
    const person = animals[current].root.position
    cam.position.copy(person).add(V(0.17, 1.06, 2.84))
    cam.lookAt(person.x, person.y + 0.32, person.z)
    cam.fov = innerWidth < innerHeight ? 51 : innerHeight < 530 ? 52 : 42
    cam.updateProjectionMatrix()
    if (t < next) return
    if (phase === 'retry') {
      play()
      return
    }
    if (phase !== 'listen') return
    if (index === pattern.length) {
      phase = 'echo'
      repeat.hidden = false
      status.textContent = '聴いた順に鈴を鳴らそう。数字キーでも演奏できるよ。'
      ui.querySelector('.notes').classList.remove('listening')
      return
    }
    light(pattern[index])
    const curr = steps.children[index]
    curr.textContent = pattern[index] + 1
    index++
    next = time + 0.61
  }
  function key(code) {
    if (code === 'Escape') close()
    if (code === 'KeyF') play()
    if (/^Digit[1-4]$/.test(code)) answer(+code.at(-1) - 1)
    if (code === 'Enter' && phase === 'win') close()
  }
  call.onclick = () => {
    hud.hideHint()
    open()
  }
  btns.forEach((btn, i) => (btn.onclick = () => answer(i)))
  done.onclick = leave.onclick = close
  repeat.onclick = play
  return {
    tick,
    key,
    open,
    get active() {
      return active
    },
    get near() {
      return near
    },
  }
}
