import { cape, route, passes, gateNames, nextTurn, entering, passageOpen } from './passage.js'
import { roadsigns } from './waymarks.js'
import { frost } from './frost.js'
import './storm.css'
import { T, V, pi, sin, cos } from './art.js'
import { ground } from './space.js'
import { spirit, omen } from './spirits.js'
import { magic } from './magic.js'
import * as audio from './sound.js'

const prologue = [
  'あっ、聞こえる？　よかった。私、書記のルミ。朝からずっと、口をぱくぱくさせてたの。',
  '海の向こうに、金色の光が見える？　あの潮冠城の王さまが、みんなの声を集めているの。',
  '城への風をつなごう。まずは左の道を北へ、潮風の峠を越えたら南の渡り道へ。二つの星門をくぐってね。',
]
const epilogue = [
  '王さまね、最後にここに残った夜、私に「おやすみ」って言ったの。私は書き留めるのに夢中で……。',
  '朝まで返事を待ってたんだね。……おやすみなさい、王さま。',
  'ほら、波の音！　これからは、書く前にちゃんと返事するよ。ありがとう、リュカ。',
]
const $ = (id) => document.getElementById(id)
const distance = (p, q) => Math.hypot(p.x - q.x, p.z - q.z)
const icon = (path) => '<svg viewBox="0 0 48 48" fill="currentColor"><path d="' + path + '"/></svg>'

export function storm({
  scene,
  cam,
  pos,
  player,
  fx,
  state,
  save,
  hud,
  resetInput,
  warp,
  face,
  lookAhead,
  act,
}) {
  $('hud').insertAdjacentHTML(
    'beforeend',
    `
  <div id="duel" hidden><div id="impact"></div>
  <div id="vitals">リュカ<b>100 / 100</b><span><i></i></span></div>
  <div id="arts"><button id="frost" title="氷花 [X]" aria-label="氷花">${icon('M23 1 L26 1 26 9 31 4 33 7 26 14 26 21 33 17 36 8 39 9 37 15 45 11 47 14 39 19 46 21 45 24 35 21 28 25 35 29 45 26 46 29 39 31 47 36 45 39 37 35 39 41 36 42 33 33 26 29 26 36 33 43 31 46 26 41 26 48 22 48 22 41 17 46 15 43 22 36 22 29 15 33 12 42 9 41 11 35 3 39 1 36 9 31 2 29 3 26 13 29 20 25 13 21 3 24 2 21 9 19 1 14 3 11 11 15 9 9 12 8 15 17 22 21 22 14 15 7 17 4 22 9Z')}<em hidden></em><kbd>X</kbd><small>氷花</small></button><button id="wave" title="星響き [Q]" aria-label="星響き">${icon('M24 0 Q27 21 46 24 Q27 27 24 48 Q21 27 2 24 Q21 21 24 0 M39 2 L40 9 46 11 40 13 39 19 37 13 31 11 37 9Z')}<em hidden></em><kbd>Q</kbd><small>星響き</small></button>
  <button id="slash" title="風切り [左クリック / J]" aria-label="風切り">${icon('M4 35 Q15 11 44 5 Q26 11 14 29 L30 19 Q24 35 4 35 M18 39 Q36 28 41 14 Q40 32 18 39')}<kbd>J</kbd><small>風切り</small></button></div></div>`
  )
  document.body.insertAdjacentHTML(
    'beforeend',
    '<button id="tale" hidden><b>書記うさぎ・ルミ</b><span></span><i></i></button><button id="leaveTale" aria-label="会話を閉じる" hidden>×</button>'
  )
  const touch = matchMedia('(pointer: coarse)').matches
  const duel = $('duel'),
    tale = $('tale'),
    cooldown = $('wave').querySelector('em')
  const ice = frost(scene),
    cold = $('frost').querySelector('em')
  for (const id of ['wave', 'slash', 'frost']) $(id).onclick = () => act(id)
  const spells = magic(scene),
    lumi = spirit(scene, 'lumi', cape[0] + 2.55, cape[1] - 0.94)
  const signs = roadsigns(scene, cam, state)
  const start = lumi.p.clone()
  function nameplate(name, css = '') {
    const el = document.createElement('div')
    el.className = 'nameplate ' + css
    el.textContent = name
    if (css !== 'friend') el.insertAdjacentHTML('beforeend', '<span><i></i></span>')
    el.hidden = true
    duel.append(el)
    return el
  }
  const friend = nameplate('ルミ', 'friend')
  const enemies = [
    [1, 88, 28],
    [1, 92, 26],
    [2, 87, -18],
    [2, 93, -20],
    [3, 90, -126],
  ].map(([stage, x, z], i) => {
    const boss = stage === 3,
      dragon = i === 3,
      unit = spirit(scene, boss ? 'regent' : dragon ? 'drake' : 'shade', x, z)
    const health = [98, 98, 134, 134, 680][i]
    const label = nameplate(
      boss ? '静寂の王　オルニス' : stage === 1 ? '宵の夜梟' : dragon ? '紅翼の仔竜' : '石橋の番梟',
      boss ? 'boss' : ''
    )
    unit.actor.visible = false
    return {
      ...unit,
      boss,
      dragon,
      label,
      stage,
      health,
      home: unit.p.clone(),
      hp: health,
      wait: 0.82 + (i % 2) * 0.63,
      wind: 0,
      attack: omen(scene, boss ? 3.27 : dragon ? 2.46 : 1.98),
      index: i,
    }
  })
  const seal = new T.Mesh(
    new T.PlaneGeometry(6, 7),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      uniforms: { t: { value: 0 } },
      vertexShader:
        'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 v;uniform float t;
      void main(){vec2 p=(v-.5)*vec2(1.,1.166);float a=atan(p.y,p.x)+t*.18,d=length(p);
        float ring=1.-smoothstep(.002,.011,abs(d-.33));
        ring+=step(.82,cos(a*18.))*(1.-smoothstep(.015,.04,abs(d-.29)));
        ring+=1.-smoothstep(.001,.012,abs(dot(abs(p),vec2(1.5,1.))-.26));
        float glint=pow(abs(sin(v.x*33.+sin(v.y*6.-t))),12.);
        gl_FragColor=vec4(vec3(.28,.08,.52)+vec3(.69,.5,.6)*ring,.75+.12*glint+.2*ring);}`,
    })
  )
  seal.position.set(90, 7.5, -112.56)
  scene.add(seal)
  let hp = 100,
    skill = 0,
    frostTime = 0,
    immune = 0,
    delay = 0,
    combo = 0,
    since = 10,
    line = -1,
    time = 0,
    combat = false,
    area = '',
    lost = 0
  let queued = 0,
    queuedAction = false
  const east = () => pos.x > 51
  const onCape = () => pos.x < -97 && pos.z > 68
  const canTalk = () => lumi.actor.visible && lumi.p.distanceTo(pos) < 4.1
  function refresh() {
    seal.visible = state.chapter < 3
    lumi.p.copy(start)
    if (state.chapter >= 4) lumi.p.set(91.4, 4, -129)
    lumi.actor.visible = !rehearsal && (state.chapter === 0 || state.chapter >= 4)
    for (const e of enemies) {
      e.actor.visible = passageOpen(state) && e.stage === (rehearsal ? 3 : state.chapter) && e.hp > 0
      if (!e.actor.visible) {
        e.label.hidden = true
        e.attack.mesh.visible = false
        e.wind = 0
      }
    }
    objective()
  }
  function objective() {
    if (entering(state)) {
      const n = nextTurn(pos, state.passage),
        [x, z] = route[n]
      state.destination = [
        x,
        z,
        gateNames[state.passage] + 'へ',
        n === passes[state.passage] ? '星門をくぐる' : '金の道標をたどる',
      ]
      return
    }
    if (state.chapter === 1 && pos.z > 40 && pos.x > 50 && pos.x < 84) {
      state.destination = [90, 53, '春風の原へ', '東の丘を越える']
      return
    }
    const live = enemies.filter((e) => e.actor.visible)
    const target = live.sort((a, b) => distance(pos, a.p) - distance(pos, b.p))[0]?.p
    const goals = [
      [start.x, start.z, '潮冠城への旅', canTalk() ? 'ルミに話しかける' : '暁の岬のルミへ'],
      [target?.x, target?.z, '草原に落ちた影', '夜梟を鎮める　' + (2 - live.length) + ' / 2'],
      [target?.x, target?.z, '閉ざされた石橋', '番梟と仔竜を鎮める　' + (2 - live.length) + ' / 2'],
      pos.z > -86
        ? [90, -89, '海を渡る鐘の音', '石橋を渡り、潮冠城へ']
        : pos.z > -101
          ? [pos.x < 90 ? 84 : 96, -102, '潮冠城・泉の広場', '噴水の脇を通り、城内へ']
          : [90, -126, '静寂の謁見室', 'オルニスを鎮める'],
      [lumi.p.x, lumi.p.z, '最後のひとこと', 'ルミに声をかける'],
      [0, 28, '声をさらう王　完', touch ? '地図から風待ちの原へ' : '西の草原へ　R で転移'],
    ]
    state.destination = state.chapter === 0 || east() ? goals[rehearsal ? 3 : state.chapter] : null
  }
  function advance() {
    state.chapter++
    state.pin = null
    hp = 100
    save()
    refresh()
    audio.chime([62, 69, 74, 78, 81], 0.125, 0.109)
    hud.toast(
      [
        '',
        '北の峠へ　・　' + (touch ? '風のボタンで道案内' : 'E で次の道標を向く'),
        '橋の手前に、もう二つの影が見える',
        '封印が解けた　・　石橋を渡ろう',
        '声が戻った　・　ルミのもとへ',
        '第一話　声をさらう王　完',
      ][state.chapter],
      3800
    )
    if (state.chapter === 5) {
      spells.nova(lumi.p)
      fx.burst(lumi.p.clone().add(V(0, 2, 0)), 0xffce54, 117)
    }
  }
  function close() {
    line = -1
    $('leaveTale').hidden = true
    tale.hidden = true
    $('hud').hidden = false
    resetInput()
  }
  function talk() {
    if (!canTalk()) return false
    const lines =
      state.chapter === 0
        ? prologue
        : state.chapter === 4
          ? epilogue
          : ['ほら、あの夜の記録。開くと王さまとまた戦えるよ。']
    if (line < 0) {
      resetInput()
      hud.hideHint()
      $('hud').hidden = true
      $('leaveTale').hidden = false
      tale.hidden = false
      face(Math.atan2(lumi.p.x - pos.x, lumi.p.z - pos.z))
    }
    if (++line === lines.length) {
      close()
      if (state.chapter === 5) {
        // A practice bout does not roll back the saved ending.
        rehearsal = true
        resetEnemies()
        warp(5)
        hud.toast('追憶　・　静寂の王')
      } else {
        advance()
        if (entering(state)) lookAhead(state.destination)
      }
      return true
    }
    tale.querySelector('span').textContent = lines[line]
    tale.querySelector('i').textContent =
      line +
      1 +
      ' / ' +
      lines.length +
      '　　' +
      (touch
        ? state.chapter === 5
          ? 'タップで再戦　／　× で戻る'
          : 'タップで次へ　◇'
        : state.chapter === 5
          ? '再戦する　E　／　戻る　Esc'
          : '次へ　E　◇')
    audio.chime([79, 86 + line], 0.072, 0.055)
    return true
  }
  $('leaveTale').onclick = close
  tale.onclick = talk
  let rehearsal = false
  function resetFighter() {
    hp = 100
    lost = frostTime = skill = immune = delay = queued = combo = 0
    since = 10
    queuedAction = combat = false
  }
  function resetEnemies() {
    resetFighter()
    for (const e of enemies) {
      e.p.copy(e.home)
      e.hp = e.health
      e.flash.value = e.frostMark.value = 0
      e.wind = 0
      e.wait = 0.79 + (e.index % 2) * 0.58
      e.attack.mesh.visible = false
    }
    refresh()
  }
  const projected = V()
  function anchor(el, p, y) {
    projected.copy(p)
    projected.y += y
    projected.project(cam)
    el.hidden =
      projected.z > 1 || projected.z < 0 || Math.abs(projected.x) > 1.1 || Math.abs(projected.y) > 1.1
    el.style.left = 50 + projected.x * 50 + '%'
    el.style.top = 50 - projected.y * 50 + '%'
  }
  function number(p, n, big) {
    const el = document.createElement('div')
    el.className = 'hit' + (big ? ' art' : '')
    el.textContent = n
    anchor(el, p, 1.68)
    el.style.marginLeft = (Math.random() - 0.5) * 68 + 'px'
    duel.append(el)
    setTimeout(() => el.remove(), 900)
  }
  function inHall() {
    return (
      Math.abs(pos.x - 90) < 10.58 && pos.z < -113.31 && pos.z > -134.72 && pos.y >= 3.45 && pos.y < 13.1
    )
  }
  function cast(action) {
    const freeze = action === 'frost',
      wave = action === 'wave'
    if (
      (!east() && !onCape()) ||
      line >= 0 ||
      lost > 0 ||
      pos.y < 0 ||
      (wave && skill > 0) ||
      (freeze && frostTime > 0)
    )
      return
    if (delay > 0) {
      queued = 0.21
      queuedAction = action
      return
    }
    const targets = enemies.filter(
      (e) => e.actor.visible && (!e.boss || inHall()) && Math.abs(e.p.y - pos.y) < 3.3
    )
    targets.sort((a, b) => distance(pos, a.p) - distance(pos, b.p))
    let yaw = player.root.rotation.y
    if (targets.length && distance(pos, targets[0].p) < (freeze ? 13 : 7.5)) {
      const q = targets[0].p
      yaw = Math.atan2(q.x - pos.x, q.z - pos.z)
      face(yaw)
    }
    if (since > 0.92) combo = 0
    const kind = freeze ? 4 : wave ? 3 : combo
    queued = since = 0
    delay = [0.32, 0.35, 0.5, 0.58, 0.55][kind]
    player.cast(time, kind)
    let center = pos
    if (freeze) {
      frostTime = 6.2
      if (targets[0] && distance(pos, targets[0].p) < 13) center = targets[0].p
      else {
        center = pos.clone().add(V(sin(yaw) * 4, 0, cos(yaw) * 4))
        center.y = ground(center.x, center.z)
      }
      ice.cast(center)
      audio.chime([86, 93, 98, 105], 0.09, 0.094)
      fx.pulse(center.clone().add(V(0, 0.4, 0)), 0x91daff, 4.2)
    } else if (wave) {
      skill = 4.6
      spells.nova(pos)
      fx.pulse(pos.clone().add(V(0, 0.55, 0)), 0x82f4ff, 6.3)
      audio.chime([62, 69, 76, 81], 0.086, 0.11)
      immune = Math.max(immune, 0.35)
    } else {
      spells.cut(pos, yaw, kind)
      combo = (combo + 1) % 3
    }
    audio.rustle(0.12, 780 + kind * 250, 0.275)
    for (const e of targets) {
      const p = e.p,
        d = distance(p, pos)
      const front = (p.x - pos.x) * sin(yaw) + (p.z - pos.z) * cos(yaw)
      if (
        freeze
          ? distance(p, center) > 4.2
          : d > (wave ? 7 : 4.04) + (e.boss ? 0.62 : 0) || (!wave && front < d * 0.1 && d > 1.67)
      )
        continue
      const shatter = !freeze && e.frostMark.value > 0
      if (shatter) {
        spells.shatter(p)
        audio.chime([93, 100, 105], 0.047, 0.075)
      }
      e.frostMark.value = freeze ? 3 : 0
      const dmg = [24, 30, 48, 78, 58][kind] + (shatter ? 32 : 0)
      e.hp = Math.max(0, e.hp - dmg)
      if (freeze && !e.boss) {
        e.wind = 0
        e.attack.mesh.visible = false
        e.wait = 2.24
      }
      e.flash.value = 0.96
      fx.burst(p.clone().add(V(0, 1.36, 0)), wave ? 0x67ffff : 0xffeba9, e.hp ? 12 : 57)
      number(p, shatter ? '砕氷 ' + dmg : dmg, kind >= 2 || shatter)
      audio.chime([69 + kind * 3, 76 + kind * 3], 0.046, 0.071)
      if (!e.hp) {
        e.actor.visible = false
        e.label.hidden = true
        e.attack.mesh.visible = false
        fx.pulse(p.clone().add(V(0, 1, 0)), 0xffd763, 2.2)
      }
    }
    if (targets.length && !enemies.some((e) => e.actor.visible)) {
      if (rehearsal) {
        rehearsal = false
        resetFighter()
        refresh()
        hud.toast('追憶を越えた')
      } else advance()
    }
  }
  function think(e, dt) {
    const p = e.p,
      d = distance(pos, p),
      zone = e.attack
    const chasing =
      d < (e.boss ? 24 : 14) && distance(pos, e.home) < 19 && pos.y > 0 && (!e.boss || inHall())
    e.frostMark.value = Math.max(0, e.frostMark.value - dt)
    const furious = e.boss && e.hp < e.health * 0.48
    if (chasing) combat = true
    // Leave room for the player to turn and for the wings to clear the lens.
    if (chasing && d < (e.boss ? 3.47 : 2.04)) {
      const gap = (e.boss ? 3.47 : 2.04) - d,
        slide = Math.min(dt * 6.4, gap)
      const dx = (p.x - pos.x) / Math.max(0.1, d),
        dz = (p.z - pos.z) / Math.max(0.1, d)
      p.x += slide * dx
      p.z += slide * (d < 0.1 ? -1 : dz)
    }
    if (!chasing || !e.wind) {
      const goal = chasing ? pos : e.home
      const gap = distance(p, goal),
        stand = chasing ? (e.boss ? 3.45 : 2.18) : 0
      const step = Math.min(Math.max(0, gap - stand), dt * (furious ? 4.1 : 3.13))
      if (step > 0 && (!chasing || d > (e.boss ? 3.45 : 2.18))) {
        p.x += ((goal.x - p.x) * step) / gap
        p.z += ((goal.z - p.z) * step) / gap
      }
      if (!chasing) {
        zone.mesh.visible = false
        e.wind = 0
        e.wait = Math.max(e.wait, 0.68)
      } else if (d < (e.boss ? 13 : e.dragon ? 10 : 5.3) && (e.wait -= dt) <= 0) {
        e.duration = furious ? 0.83 : e.dragon ? 1.04 : 1.23
        e.wind = 1
        zone.show(pos.x, pos.z)
        audio.chime(e.boss ? [44, 51, 56] : [53, 60], 0.105, 0.097)
      }
    } else {
      e.wind = Math.max(0, e.wind - dt / e.duration)
      zone.progress.value = 1 - e.wind
      if (e.wind === 0) {
        e.wait = furious ? 0.64 : e.boss ? 1.14 : 1.67
        zone.mesh.visible = false
        const q = zone.mesh.position
        spells.strike(q, zone.r)
        if (e.dragon) {
          fx.burst(q, 0xff6a23, 40)
          fx.pulse(q.clone().add(V(0, 0.19, 0)), 0xff5628, zone.r)
        }
        audio.rustle(0.23, 286, 0.47)
        if (immune <= 0 && distance(pos, q) < zone.r && pos.y - ground(pos.x, pos.z) < 1.07) {
          hp = Math.max(0, hp - (e.boss ? (furious ? 37 : 29) : e.dragon ? 21 : 16))
          immune = 0.91
          $('impact').animate([{ opacity: 1 }, { opacity: 0 }], 480)
          audio.chime([40, 35], 0.153, 0.12)
          if (!hp) {
            lost = 1.4
            resetInput()
            $('vitals').hidden = false
            hud.toast('風が途切れた……　直前の地点へ', 2600)
          }
        }
      }
    }
    // Keep the wings inside the pillars even while circling a player at the wall.
    if (e.boss) {
      p.x = T.MathUtils.clamp(p.x, 83, 97)
      p.z = T.MathUtils.clamp(p.z, -132, -115.7)
    }
    p.y = ground(p.x, p.z)
    e.update(time, dt, pos, e.wind ? 1 - e.wind : 0)
    e.label.hidden = e.boss ? !chasing : d > 23
    if (!e.label.hidden && !e.boss) anchor(e.label, p, e.size + e.puppet.position.y + 0.26)
    e.label.querySelector('i').style.transform = 'scaleX(' + e.hp / e.health + ')'
  }
  function tick(t, dt, canCast) {
    time = t
    spells.tick(dt)
    ice.tick(dt)
    seal.material.uniforms.t.value = t
    combat = false
    duel.hidden = !east() && !onCape()
    if (entering(state)) {
      const [x, z] = route[passes[state.passage]]
      if (Math.hypot(pos.x - x, pos.z - z) < 4.6 && Math.abs(pos.y - ground(x, z)) < 3.5) {
        const name = gateNames[state.passage++]
        state.pin = null
        refresh()
        save()
        hud.area(name)
        hud.toast(
          passageOpen(state)
            ? '城への風が戻った　・　東の丘の夜梟を鎮めよう'
            : '北の星門が灯った　・　次は南の渡り道へ',
          3600
        )
        audio.chime([72, 79, 84, 88, 91], 0.1, 0.1)
        fx.burst(V(x, ground(x, z) + 1.4, z), 0xffe48a, 49)
      }
    }
    signs.update(t, pos)
    if (lost > 0) {
      lost -= dt
      if (lost <= 0) {
        resetEnemies()
        warp(state.chapter >= 3 ? 5 : 4)
      }
      return
    }
    if (lumi.actor.visible) lumi.update(t, dt, pos)
    if (lumi.actor.visible && distance(pos, lumi.p) < 19) anchor(friend, lumi.p, 1.63)
    else friend.hidden = true
    frostTime = Math.max(0, frostTime - dt)
    skill = Math.max(0, skill - dt)
    immune -= dt
    delay -= dt
    since += dt
    if (queued > 0) {
      queued -= dt
      if (canCast && delay <= 0) cast(queuedAction)
    }
    for (const e of enemies) if (e.actor.visible) think(e, dt)
    objective()
    if (
      state.chapter === 3 &&
      pos.z <= -86 &&
      pos.y >= 3.45 &&
      !state.court &&
      Math.abs(pos.x - 90) < 22
    ) {
      state.court = true
      save()
    }
    const place = inHall()
      ? '静寂の謁見室'
      : pos.z <= -86 && pos.z >= -138 && Math.abs(pos.x - 90) <= 22
        ? '潮冠城'
        : pos.z <= -38 && Math.abs(pos.x - 90) <= 3.7
          ? '白潮の石橋'
          : '春風の原'
    if (east() && !entering(state) && pos.y >= 3.45 && area !== place) {
      if ((area || place !== '春風の原') && place !== '静寂の謁見室') hud.area(place)
      area = place
    }
    $('arts').hidden = !canCast
    $('vitals').hidden = !combat && hp === 100
    const label = $('vitals').querySelector('b')
    if (label.textContent !== hp + ' / 100') label.textContent = hp + ' / 100'
    $('vitals').querySelector('i').style.transform = 'scaleX(' + hp / 100 + ')'
    cold.hidden = frostTime === 0
    if (frostTime && cold.textContent !== frostTime.toFixed(1)) cold.textContent = frostTime.toFixed(1)
    cooldown.hidden = skill === 0
    if (skill && cooldown.textContent !== skill.toFixed(1)) cooldown.textContent = skill.toFixed(1)
  }
  refresh()
  return {
    landmark: () => signs.label(pos),
    cast,
    talk,
    close,
    tick,
    objective,
    converse(t, dt) {
      time = t
      spells.tick(dt)
      ice.tick(dt)
      lumi.update(t, dt, pos)
      const focus = pos
        .clone()
        .lerp(lumi.p, 0.55)
        .add(V(0, 0.87, 0))
      const side = V(pos.z - lumi.p.z, 0, lumi.p.x - pos.x)
      const separation = side.length()
      if (separation < 0.1) side.set(1, 0, 0.4)
      const halfWidth = Math.tan((cam.fov * pi) / 360) * cam.aspect
      side.setLength(Math.max(3.45, (0.56 * separation + 0.53) / halfWidth))
      const eye = focus.clone().add(side)
      eye.y = Math.max(ground(eye.x, eye.z, pos.y) + 0.77, focus.y + 0.88)
      cam.position.lerp(eye, 1 - Math.exp(-dt * 6.8))
      cam.lookAt(focus)
    },
    get talking() {
      return line >= 0
    },
    get fallen() {
      return lost > 0
    },
    get cue() {
      return canTalk() ? (state.chapter === 5 ? 'ルミと話す・再戦' : 'ルミと話す') : ''
    },
    get battle() {
      return combat
    },
    get boss() {
      return combat && (state.chapter === 3 || rehearsal)
    },
    get stats() {
      return {
        hp,
        skill,
        chapter: state.chapter,
        combat,
        lost,
        enemies: enemies
          .filter((e) => e.actor.visible)
          .map((e) => [e.hp, e.p.x, e.p.z, e.wind * (e.duration || 0)]),
      }
    },
  }
}
