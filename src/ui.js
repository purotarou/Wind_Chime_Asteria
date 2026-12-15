import { tablet } from './device.js'
import { docks, garden } from './harbor.js'
import { quality } from './quality.js'
import { cartography, topography, mapPoint, chartBounds } from './atlas.js'
import picture from '../assets/journal.jpg'
import { bells } from './land.js'
import { audible, levels, volume } from './sound.js'
import './ui.css'
import './chart.css'
const shapes = {
  ray: '<path d="M12 7C9 10 6 8 1 6q2 8 9 8l2 3 2-3q7 0 9-8c-5 2-8 4-11 1ZM10 16Q11 20 6 20M14 16q-1 4 4 4"/>',
  harp: '<path d="M4 3Q2 18 13 21Q22 19 20 3Q13 10 4 3ZM8 6v12M12 7v13M16 6v13"/>',
  bell: '<path d="M4 17q3-2 3-8a5 5 0 0110 0q0 6 3 8H4ZM10 20q2 3 4 0M12 2v2"/>',
  wind: '<path d="M2 9h10a3 3 0 1 0-3-3M1 12h18a3 3 0 1 0-3-3M4 15h10a3 3 0 1 1-3 3"/>',
  star: '<path fill="currentColor" stroke="none" d="M12 0Q13 10 21 12Q13 14 12 24Q11 14 3 12Q11 10 12 0M20 0L21 3L24 4L21 5L20 8L19 5L16 4L19 3Z"/>',
  book: '<path d="M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15M6 8l2 .5M16 8.5l2-.5M6 12l2 .5M16 12.5l2-.5"/>',
  sound: '<path d="M3 9h4l5-5v16l-5-5H3ZM15 8q4 4 0 8M18 5q7 7 0 14"/>',
  mute: '<path d="M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6l-6 6"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M17 6l-3 8-7 4 3-8Z"/>',
  run: '<circle cx="16" cy="4" r="2" fill="currentColor"/><path stroke-width="2.4" d="M5 12l4-5 5 1-4 6 5 2-1 6M14 8l2 4 5-2M10 14l-3 5H2"/>',
  jump: '<path stroke-width="2" d="M5 12l7-9 7 9M12 4v14M4 21q8-3 16 0"/>',
  glide: '<path d="M12 11Q7 5 1 5q2 5 6 6l-4 1q2 3 7 3l2 5 2-5q5 0 7-3l-4-1q4-1 6-6-6 0-11 6Z"/>',
  cross: '<path d="M5 5l14 14M19 5L5 19"/>',
  pin: '<path d="M12 1 22 12 12 23 2 12Z"/><path fill="currentColor" d="m12 7 4 5-4 5-4-5Z"/>',
  home: '<path d="M2 12 12 3l10 9M5 10v11h14V10M10 20v-6h4v6"/>',
}
export const icon = (name) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  shapes[name] +
  '</svg>'
const $ = (id) => document.getElementById(id)
const button = (id, name, label, key = '') =>
  '<button id="' +
  id +
  '" aria-label="' +
  label +
  '" title="' +
  label +
  (key ? ' [' + key + ']' : '') +
  '">' +
  icon(name) +
  (key ? '<kbd>' + key + '</kbd>' : '') +
  '</button>'
const controls = [
  ['W A S D', '移動'],
  ['ドラッグ / ← → ↑ ↓', '視点を回す'],
  ['ホイール / ピンチ', 'カメラの距離'],
  ['Shift', 'ダッシュ'],
  ['Space', 'ジャンプ・空中で滑空切替'],
  ['E', '風の導き・鐘・乗り降り'],
  ['J / Q / X', '連撃・星響き・氷花'],
  ['泳いで E', '星波のエイで波に乗る'],
  ['M', '島の地図・転移'],
  ['F', '生き物の歌を聴く'],
  ['T', '時刻を切り替える'],
  ['H / Esc', '旅の手帳・閉じる'],
  ['R', '通過地点／風待ちの原に戻る'],
]
export function ui(action, hasRyuka) {
  const atlas = topography()
  document.body.insertAdjacentHTML(
    'beforeend',
    `
 <div id="vignette"></div>
 <main id="hud">
 <button id="map" aria-label="島の地図" title="島の地図 [M]"><canvas width="320" height="320" id="mini"></canvas><b>N</b><kbd>M</kbd></button>
 <button id="quest"><span>${icon('pin')}</span><div><strong id="goal"></strong><small id="detail"></small></div></button>
 <nav><div id="counter">${icon('star')}<b id="score">0</b><i> / 18</i></div>${button('sound', 'sound', '音の切替')}${button('help', 'book', '旅の手帳', 'H')}</nav>
 <div id="place"><small>Ａ Ｓ Ｔ Ｅ Ｒ Ｉ Ａ</small><strong></strong><div>━━━━　✦　━━━━</div></div>
 <div id="toast"></div>
 <div id="stick"><div></div></div>
 <div id="energy"><div>${icon('wind')}<span><i></i></span></div></div>
 <div id="actions">${button('sprint', 'run', 'ダッシュ', 'Shift')}${button('power', 'wind', '風の導き', 'E')}${button('jump', 'jump', 'ジャンプ', 'Space')}</div>
 <button id="context"></button>
 <div id="tutorial"> <kbd>WASD</kbd> 移動　 <kbd>クリック</kbd> 視点操作　<kbd>Esc</kbd> 解除　 <kbd>Space</kbd> ジャンプ　 <kbd>E</kbd> 話す・導き </div>
 </main>
 <aside id="modal" hidden><section><header><h1></h1>${button('close', 'cross', '閉じる')}</header><div id="content"></div></section></aside>
 `
  )
  const mini = $('mini').getContext('2d')
  const hud = $('hud'),
    modal = $('modal')
  for (const id of ['map', 'quest', 'sound', 'help', 'jump', 'power', 'context', 'close'])
    $(id).onclick = () => action(id)
  modal.onclick = (e) => {
    if (e.target === modal) action('close')
  }
  let timer,
    areaTimer,
    prev = '',
    prevJump,
    prevContext
  function toast(msg, ms = 2750) {
    clearTimeout(timer)
    $('toast').innerHTML = icon('star') + msg
    $('toast').classList.add('show')
    timer = setTimeout(() => $('toast').classList.remove('show'), ms)
  }
  function area(name) {
    clearTimeout(areaTimer)
    $('place').querySelector('strong').textContent = name
    $('place').classList.add('show')
    areaTimer = setTimeout(() => $('place').classList.remove('show'), 3400)
  }
  const mapDraw = (ctx, pos, yaw, state, full) => cartography(ctx, pos, yaw, state, full, atlas)
  function open(mode, pos, yaw, state) {
    modal.hidden = !mode
    hud.hidden = !!mode
    if (!mode) return
    modal.dataset.mode = mode
    modal.querySelector('section').scrollTop = 0
    modal.querySelector('h1').textContent = mode === 'map' ? 'アステリア群島' : '旅の手帳'
    const page = $('content')
    if (mode === 'map') {
      page.innerHTML = `<canvas id="chart" width="920" height="920" aria-label="目的地を選ぶ"></canvas>
      <div id="guideStats"><span>鐘　${state.lit.length} / 3</span><span>星　${state.got.length} / 18</span><span>歌　${state.songs.length} / 3</span></div>
      <div id="legend">${[
        ['◆', '風の鐘', '#ffce4b'],
        ['✧', '共鳴済み', '#66fff6'],
        ['✦', '星のかけら', '#fff5a3'],
        ['♫', '島の歌', '#ffb7da'],
      ]
        .map(
          ([mark, name, hue]) =>
            '<span><i style="--swatch:' + hue + '">' + mark + '</i>' + name + '</span>'
        )
        .join('')}</div>
      <button id="mapHint"></button><div id="warps"></div>`
      mapDraw($('chart').getContext('2d'), pos, yaw, state, true)
      const hint = $('mapHint')
      hint.textContent = state.pin ? '◎ ' + state.pin[2] + ' の目印を消す' : '地図を選んで目印を置く'
      hint.disabled = !state.pin
      hint.onclick = () => action('pin', null)
      $('chart').onclick = (e) => {
        const rect = $('chart').getBoundingClientRect()
        const spot = mapPoint(
          ((e.clientX - rect.left) * chartBounds.span) / rect.width + chartBounds.x,
          ((e.clientY - rect.top) * chartBounds.span) / rect.height + chartBounds.z,
          state
        )
        if (spot) action('pin', spot)
        else hint.textContent = '島の近くを選んでください'
      }
      ;['風待ちの原', ...bells.map((b) => b[2])].forEach((name, i) => {
        const el = document.createElement('button')
        el.disabled = state.passage < 2 || (i > 0 && !state.lit.includes(i - 1))
        el.innerHTML = icon(el.disabled ? 'pin' : i === 0 ? 'home' : 'bell') + name
        el.onclick = () => action('warp', i - 1)
        $('warps').append(el)
      })
      for (const [i, name] of [
        [4, '春風の原'],
        [5, '潮冠城前'],
        [6, state.wings ? '桜の船着場' : '翼を探す・桜の船着場'],
        [7, '暁の岬'],
        [8, '潮風の峠'],
      ]) {
        const b = document.createElement('button')
        b.innerHTML = icon('compass') + name
        b.disabled =
          ((i === 4 || i === 6) && state.passage < 2) ||
          (i === 8 && !state.passage) ||
          (i === 5 && (!state.court || state.chapter < 3))
        b.onclick = () => action('warp', i)
        $('warps').append(b)
      }
      const station = document.createElement('button')
      station.id = 'dock'
      station.innerHTML = icon('compass') + '船着場へ案内'
      station.onclick = () => action('pin', [docks[0].x, docks[0].z, docks[0].name])
      $('warps').append(station)
      const sky = document.createElement('button')
      sky.id = 'garden'
      sky.innerHTML =
        icon(state.garden ? 'wind' : 'pin') + garden.name + (state.garden ? '' : '（船で開放）')
      sky.disabled = !state.garden || state.passage < 2
      sky.onclick = () => action('warp', 3)
      $('warps').append(sky)
      if (state.lit.length === 3 && state.wings) {
        const fly = document.createElement('button')
        fly.id = 'course'
        fly.textContent = '✦　星渡りの航路に挑戦' + (state.best ? '　最高 ' + state.best + ' pt' : '')
        fly.onclick = () => action('course')
        page.append(fly)
      }
    } else {
      const stories = [
        [
          '潮騒の風車',
          'ずっと止まっていた帆が、一枚ずつ風を拾った。海の向こうで、誰かが同じ旋律を口ずさんでいる。',
        ],
        ['桜守の丘', '枝に結ばれた赤い糸。その先で、雲の音庭へ渡る飛行船が待っていた。'],
        ['天環の聖堂', '空の時計に針はない。風を運ぶ人が帰るたび、環がひとつ、星を巡る。'],
      ]
      page.innerHTML = `<div class="illustration"><img src="${picture}" alt="海を見渡す風の旅人リュカ"><h2>風鈴のアステリア</h2></div>
 <div class="tabs"><button class="selected">旅の記録</button><button>操作ガイド</button><button>設定</button></div>
 <div class="chapter"><p>私の名はリュカ。風を運ぶ旅人だ。<br>島から届いた最後の便りには、ひと言だけ。<br>「三つの鐘を鳴らして、空の時計を動かして」</p>
 ${stories.map(([title, story], i) => '<div class="memory ' + (state.lit.includes(i) ? 'read' : '') + '">' + icon('bell') + '<div><b>' + title + '</b><p>' + (state.lit.includes(i) ? story : ['高台を下り、朱色の風車のふもとへ。', '浅瀬の向こう、桜に囲まれた石の門へ。', '北の大きな天球儀を目印に、聖堂の庭へ。'][i]) + '</p></div></div>').join('')}
 <div class="memory ${state.garden ? 'read' : ''}">${icon('wind')}<div><b>雲の音庭</b><p>${state.harmony ? '風の合奏を奏でると、海の向こうから琥珀色の夕映えが戻ってきた。時刻を変えて、もう一度見に行こう。' : state.garden ? '風に触れると、八本の弦が鳴った。島の歌を三つ覚えたら、もう一度弾いてみよう。' : '桜守の丘の石門をくぐり、北の桟橋から飛行船に乗ろう。'}</p></div></div>
 <p class="record">✦　星　${state.got.length} / 18　 ♫　${state.songs.length} / 3　 ${state.lit.length === 3 ? '滑空競技　' + state.best + ' pt' : '風の鐘　' + state.lit.length + ' / 3'}</p></div>
 <div class="chapter" hidden><p>暁の岬でルミと話し、北の峠と南の渡り道の星門を順にくぐって潮冠城へ。E で次の道標を向きます。画面をクリックして視点操作、Escで解除。左クリックか J で風の連撃、Q で周囲に旋風を放ちます。X の氷花は離れた敵の足元に氷の結晶を咲かせ、小さな敵の攻撃を止めます。青く光る間に風の技を当てると砕氷が発動します。敵が赤い予兆を見せたら範囲の外へ走りましょう。M の地図から春風の原に戻れます。</p><p>桜の船着場から飛行船で雲の音庭へ渡り、宝箱から天青の翼を手に入れましょう。鐘のそばで E を押すと、上昇気流が生まれます。気流の中で跳び、上空でもう一度ジャンプすると滑空できます。道に迷ったら E で風の精スズを呼びましょう。翼を手に入れて三つの鐘を鳴らすと、地図から滑空競技に挑戦できます。</p>
 <div class="keys">${controls.map(([key, d]) => '<div><kbd>' + key + '</kbd>' + d + '</div>').join('')}</div>
 <p>深い水で E を押すと「星波のエイ」を呼べます。エイの背からジャンプすると、海上からでも滑空できます。タッチ操作は左側で移動、右側で視点変更。進行はこのブラウザに自動保存されます。</p></div>
 <div class="chapter prefs" hidden>
 <h2>グラフィック</h2>
 <div id="qualities">${['軽量', '標準', '高精細'].map((q, i) => '<button aria-pressed="' + (quality.level === i) + '">' + q + '</button>').join('')}</div>
 <p>軽量では草花、影、水面の描画を軽くします。標準では動作に応じて解像度を調整します。高精細では遠くの草花や建物の陰影も緻密に描きます。</p>
 <h2>リュカの姿</h2>
 <div id="models"><button aria-pressed="${hasRyuka && !state.classic}" ${hasRyuka ? '' : 'disabled'}>風の旅人</button><button aria-pressed="${!hasRyuka || state.classic}">クラシック</button></div>
 ${hasRyuka ? '' : '<p>風の旅人を読み込めなかったため、クラシックで表示しています。</p>'}
 <h2>サウンド</h2>
 <div class="mix">${[
   ['score', '音楽'],
   ['effects', '効果音・環境音'],
 ]
   .map(
     ([id, name]) =>
       '<label><span>' +
       name +
       '</span><input type="range" value="' +
       levels[id] +
       '" min="0" max="100" data-mix="' +
       id +
       '" aria-label="' +
       name +
       '"><output>' +
       levels[id] +
       '</output></label>'
   )
   .join('')}</div>
 <button id="volume"></button>
 <p>設定はこのブラウザに保存されます。</p>
 </div>
 <div class="row"><button id="time">朝と宵を切替</button><button id="back">旅を続ける</button></div>`
      if (state.lit.length === 3) {
        const replay = document.createElement('button')
        replay.id = 'replay'
        replay.textContent = '▷　星渡りの鯨をもう一度見る'
        replay.onclick = () => action('replay')
        page.querySelector('.chapter').append(replay)
      }
      if (state.harmony) $('time').textContent = '朝・宵・夕映え'
      const record = page.querySelector('.record')
      const reward = document.createElement('p')
      reward.className = 'benefit'
      reward.textContent =
        state.got.length < 6
          ? '星を6個集めると、風の精スズが旅のお供に。'
          : state.got.length < 12
            ? '星を12個集めると、新しい装い「夜凪」が届きます。'
            : state.got.length < 18
              ? 'すべての星を集めると、滑空中に風を呼んで上昇できます。'
              : '星渡りの加護　滑空中は体力が減らず、E で上昇できます。'
      record.after(reward)
      if (state.got.length >= 12) {
        const dress = document.createElement('button')
        dress.id = 'dress'
        dress.textContent = state.azure ? '朱風に着替える' : '夜凪に着替える'
        dress.onclick = () => action('dress')
        reward.append(dress)
      }
      const forms = [...page.querySelectorAll('#models button')]
      forms.forEach(
        (el, i) =>
          (el.onclick = () => {
            action('model', Boolean(i))
            forms.forEach((button, j) => button.setAttribute('aria-pressed', i === j))
          })
      )
      const choices = [...page.querySelectorAll('#qualities button')]
      choices.forEach(
        (button, i) =>
          (button.onclick = () => {
            window.dispatchEvent(new CustomEvent('asteria-quality', { detail: i }))
            choices.forEach((el, j) => el.setAttribute('aria-pressed', j === i))
          })
      )
      for (const slider of page.querySelectorAll('[data-mix]')) {
        slider.oninput = () => {
          const id = slider.dataset.mix
          volume(id, Number(slider.value))
          slider.nextElementSibling.value = levels[id]
        }
      }
      const setVolume = () =>
        ($('volume').innerHTML =
          icon(audible() ? 'sound' : 'mute') + (audible() ? ' 音をオフにする' : ' 音をオンにする'))
      $('volume').onclick = () => {
        action('sound')
        setVolume()
      }
      setVolume()
      const tabs = page.querySelectorAll('.tabs button')
      tabs.forEach(
        (btn, i) =>
          (btn.onclick = () => {
            tabs.forEach((b, k) => b.classList.toggle('selected', i === k))
            page.querySelectorAll('.chapter').forEach((d, j) => (d.hidden = i !== j))
          })
      )
      $('time').onclick = () => action('time')
      $('back').onclick = () => action('close')
    }
  }
  let nextMap = 0
  function update(pos, yaw, state, near, energy, air, glide, dist, cue, riding) {
    if (!tablet || performance.now() >= nextMap) {
      mapDraw(mini, pos, yaw, state, false)
      nextMap = performance.now() + 70
    }
    const goal = state.pin ? null : state.destination
    const metres = Math.round(goal ? Math.hypot(goal[0] - pos.x, goal[1] - pos.z) : dist)
    const key = [
      state.lit.length,
      state.got.length,
      metres,
      state.pin?.[2],
      goal?.[2],
      goal?.[3],
      audible(),
    ].join()
    if (prev !== key) {
      prev = key
      $('sound').innerHTML = icon(audible() ? 'sound' : 'mute')
      $('score').textContent = state.got.length
      const done = state.lit.length === 3
      $('goal').textContent = goal
        ? goal[2]
        : state.pin
          ? state.pin[2]
          : done
            ? '星の歌が響く島'
            : '風の鐘を鳴らす'
      $('detail').textContent = goal
        ? goal[3] + '　・　' + metres + ' m'
        : state.pin
          ? '目印まで　' + Math.round(dist) + ' m'
          : done
            ? state.got.length === 18
              ? 'すべての星が空に還った'
              : '星のかけら　' + state.got.length + ' / 18'
            : state.lit.length + ' / 3　・　最寄りの鐘まで ' + Math.round(dist) + ' m'
    }
    const j = air && !glide && state.wings ? 'glide' : 'jump'
    if (j !== prevJump) {
      $('jump').innerHTML = icon(j) + '<kbd>Space</kbd>'
      prevJump = j
    }
    const ctxt =
      cue || (near >= 0 ? (state.lit.includes(near) ? '上昇気流に乗る' : '風の鐘を鳴らす') : '')
    if (ctxt !== prevContext) {
      $('context').hidden = !ctxt
      $('context').innerHTML = '<kbd>E</kbd> ' + ctxt
      const graphic = ctxt.includes('エイ')
        ? 'ray'
        : ctxt.includes('竪琴')
          ? 'harp'
          : ctxt.includes('鐘')
            ? 'bell'
            : 'wind'
      hud.classList.toggle('surfing', !!riding)
      const message = ctxt || '風の導き'
      $('power').setAttribute('aria-label', message)
      $('power').title = message + ' [E]'
      $('power').innerHTML = icon(graphic) + '<kbd>E</kbd>'
      prevContext = ctxt
    }
    $('energy').style.opacity = energy < 0.999 ? 1 : 0
    $('energy').querySelector('i').style.transform = 'scaleX(' + energy + ')'
  }
  return {
    toast,
    area,
    open,
    update,
    hideHint: () => ($('tutorial').style.opacity = 0),
  }
}
