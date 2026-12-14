import { fitTexture } from './device.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { T, sin, cos, group, glow, rock } from './art.js'
import { createDrift } from './drift.js'
import source from '../assets/Suzu.glb?url'

// Keep the small light guide playable until the companion has loaded.
export function companion(scene, fallback) {
  const actor = group(scene)
  actor.name = 'Suzu'
  actor.visible = false
  const motes = Array.from({ length: 7 }, (_, i) =>
    rock(actor, i % 2 ? '#fff9b1' : '#92ffff', 0, 0, 0, 0.014, 0.032, 0.015)
  )
  const light = glow(actor, 0x69efff, 0, 0.03, -0.16, 1.2)
  light.material.opacity = 0.55
  const clock = { value: 0 }
  const drift = createDrift()
  let ready = false
  new GLTFLoader(new T.LoadingManager())
    .setMeshoptDecoder(MeshoptDecoder)
    .loadAsync(source)
    .then(({ scene: pet }) => {
      pet.rotation.y = -Math.PI / 2
      pet.position.set(0, -0.5, 0.08)
      pet.traverse((obj) => {
        if (!obj.isMesh) return
        const mat = new T.MeshLambertMaterial({ map: fitTexture(obj.material.map, 512) })
        mat.onBeforeCompile = (shader) => {
          shader.uniforms.flap = clock
          shader.vertexShader =
            'uniform float flap;\n' +
            shader.vertexShader.replace(
              '#include <begin_vertex>',
              `
     #include <begin_vertex>
     float wing=smoothstep(.195,.394,abs(position.z))*(1.-smoothstep(.36,.46,position.y));
     transformed.y+=wing*.112*sin(flap*13.);
     transformed.z+=.064*sin(flap*3.21+position.y*5.)*(1.-smoothstep(-.33,-.13,position.x));
    `
            )
          shader.fragmentShader = shader.fragmentShader.replace(
            '#include <opaque_fragment>',
            `
     outgoingLight=.46*outgoingLight+.72*diffuseColor.rgb;
     outgoingLight+=vec3(.048,.12,.13)*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
     #include <opaque_fragment>
    `
          )
        }
        obj.material = mat
      })
      actor.add(pet)
      ready = true
    })
    .catch(() => console.warn('スズの代わりに案内灯を表示します。'))
  let lastYaw = 0
  return {
    setVisible(on) {
      actor.visible = on && ready && actor.scale.x > 0.001
      fallback.visible = on && !ready && actor.scale.x > 0.001
    },
    tick(t, dt, goal, pos, view, leading) {
      clock.value = t
      if (goal) {
        const delta = Math.atan2(pos.x - goal.x, pos.z - goal.z)
        lastYaw = (leading ? delta : view - 0.44) + 0.21 * sin(t * 2.16)
      }
      const p = drift(dt, goal, lastYaw, leading)
      const g = ready ? actor : fallback
      g.position.set(p.x, p.y, p.z)
      g.rotation.set(0.078 * sin(t * 3.2), p.yaw, p.bank + 0.039 * cos(t * 2.8), 'YXZ')
      actor.scale.setScalar(p.scale * (leading ? 0.59 : 0.49))
      fallback.scale.setScalar(p.scale)
      this.setVisible(true)
      if (!actor.visible) return
      motes.forEach((m, i) => {
        const u = (t * 0.89 + i / 7) % 1,
          a = 2.4 * i + t * 1.4
        m.position.set(0.46 * cos(a), u - 0.63, sin(a) * 0.42 - 0.09)
        m.scale.setScalar(0.015 * sin(Math.PI * u))
        m.scale.y *= 2
      })
    },
  }
}
