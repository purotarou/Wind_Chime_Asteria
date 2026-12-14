import drake from '../assets/drake.glb?url'
import { fitTexture } from './device.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { T, V, group, rock, pi, sin, cos } from './art.js'
import { ground } from './space.js'
import lumi from '../assets/lumi.glb?url'
import shade from '../assets/shade.glb?url'
import regent from '../assets/regent.glb?url'

const models = new Map()
function load(url) {
  if (!models.has(url))
    models.set(
      url,
      new GLTFLoader(new T.LoadingManager()).setMeshoptDecoder(MeshoptDecoder).loadAsync(url)
    )
  return models.get(url)
}

export function spirit(scene, kind, x, z) {
  const friendly = kind === 'lumi',
    boss = kind === 'regent',
    size = friendly ? 1.29 : boss ? 3.94 : kind === 'drake' ? 1.78 : 1.56
  const actor = group(scene, x, ground(x, z), z),
    puppet = group(actor)
  actor.name = kind
  const frostMark = { value: 0 },
    flash = { value: 0 },
    beat = { value: 0 }
  const sigil = rock(
    puppet,
    friendly ? '#ffcb58' : '#7e539a',
    0,
    0.45 * size,
    0,
    0.21 * size,
    0.37 * size,
    0.21 * size
  )
  const shadow = new T.Mesh(
    new T.CircleGeometry(boss ? 1.76 : friendly ? 0.33 : 0.59, 32),
    new T.MeshBasicMaterial({ transparent: true, opacity: 0.27, color: 0x19123a, depthWrite: false })
  )
  shadow.rotation.x = -pi / 2
  shadow.position.y = 0.052
  actor.add(shadow)
  load({ lumi, shade, regent, drake }[kind])
    .then(({ scene: source }) => {
      const model = source.clone(true)
      const bounds = new T.Box3().setFromObject(model, true)
      model.scale.multiplyScalar(size / (bounds.max.y - bounds.min.y))
      model.rotation.y = -pi / 2
      model.traverse((m) => {
        if (!m.isMesh) return
        m.castShadow = true
        m.frustumCulled = false
        const map = m.material.map
        fitTexture(map)
        m.material = new T.MeshLambertMaterial({ map })
        m.material.customProgramCacheKey = () => kind
        m.material.onBeforeCompile = (s) => {
          Object.assign(s.uniforms, { beat, flash, frostMark })
          const bend = friendly
            ? 'float ear=smoothstep(.62,.97,position.y); transformed.x+=.048*ear*sin(beat*3.+position.z*9.);'
            : 'float wing=smoothstep(' +
              (boss ? '.14' : '.27') +
              ',.5,abs(position.z)); transformed.y+=wing*.108*sin(beat*4.6-abs(position.z)*3.);transformed.x+=wing*.069*cos(beat*4.6);'
          s.vertexShader =
            'uniform float beat;\n' +
            s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + bend)
          s.fragmentShader =
            'uniform float flash,frostMark;\n' +
            s.fragmentShader.replace(
              '#include <opaque_fragment>',
              `
       float rim=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
       outgoingLight=outgoingLight*.61+diffuseColor.rgb*.62+rim*vec3(.11,.24,.35)+flash*vec3(.94,.66,.34);
       outgoingLight=mix(outgoingLight,outgoingLight*vec3(.4,.85,1.15)+vec3(.012,.19,.42)+rim*vec3(.33,.76,1.),smoothstep(0.,.4,frostMark));
       #include <opaque_fragment>`
            )
        }
      })
      puppet.remove(sigil)
      puppet.add(model)
    })
    .catch((err) => console.warn('精霊の読み込み', kind, err))
  function update(t, dt, player, charge = 0) {
    const a = t + x * 1.44
    beat.value = a
    flash.value = Math.max(0, flash.value - dt * 6)
    puppet.position.y = friendly
      ? 0.015 + 0.064 * Math.max(0, sin(a * 2.8)) ** 4
      : kind === 'drake'
        ? 0.85 + 0.22 * sin(a * 3.7) + charge * 0.72
        : 0.49 + 0.147 * sin(a * 3) + charge * 0.43
    puppet.rotation.z = 0.049 * sin(a * 2.9)
    puppet.rotation.x = (friendly ? 0.044 : 0.087) * cos(a * 2.3) - 0.26 * charge
    const p = actor.position,
      diff = Math.atan2(player.x - p.x, player.z - p.z) - actor.rotation.y
    actor.rotation.y += Math.atan2(sin(diff), cos(diff)) * (1 - Math.exp(-dt * 9))
    shadow.scale.setScalar(1 - 0.21 * puppet.position.y)
  }
  return { actor, puppet, size, p: actor.position, update, flash, frostMark }
}

// Sample the ground at the moment of targeting. The warning follows slopes but never tracks the player.
export function omen(scene, r) {
  const geom = new T.RingGeometry(0.001, r, 64, 10).rotateX(-pi / 2),
    points = geom.attributes.position
  const progress = { value: 0 }
  const mesh = new T.Mesh(
    geom,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      uniforms: { progress },
      vertexShader: `varying vec2 coords;
    void main(){coords=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 coords;uniform float progress;
    void main(){
      float d=length(coords),a=atan(coords.y,coords.x);
      float rim=smoothstep(.935,.972,d)+.67*smoothstep(.82,.86,d)*step(.5,cos(24.*a));
      float arc=1.-smoothstep(.0,.048,abs(d-progress));
      gl_FragColor=vec4(1.,.034+.53*arc,.11+.22*rim,.23+.67*rim+.33*arc+.19*progress);
    }`,
    })
  )
  mesh.visible = false
  mesh.frustumCulled = false
  scene.add(mesh)
  function show(x, z) {
    mesh.position.set(x, ground(x, z), z)
    for (let i = 0; i < points.count; i++)
      points.setY(i, ground(x + points.getX(i), z + points.getZ(i)) - mesh.position.y + 0.083)
    points.needsUpdate = true
    progress.value = 0
    mesh.visible = true
  }
  return { r, mesh, progress, show }
}
