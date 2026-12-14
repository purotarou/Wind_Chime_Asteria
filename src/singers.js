import { fitTexture } from './device.js'
import { T, group, sin, pi } from './art.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import haku from '../assets/haku.glb?url'
import mio from '../assets/mio.glb?url'
import ruu from '../assets/ruu.glb?url'

const loader = new GLTFLoader(new T.LoadingManager()).setMeshoptDecoder(MeshoptDecoder)
export function singer(root, i) {
  const original = [...root.children]
  const rig = group(root)
  const clock = { value: 0 },
    accent = { value: 0 }
  const id = ['Haku', 'Mio', 'Ruu'][i]
  loader
    .loadAsync([haku, mio, ruu][i])
    .then(({ scene: model }) => {
      model.name = id
      model.rotation.y = -pi / 2
      const size = new T.Box3().setFromObject(model, true)
      model.scale.multiplyScalar([1.18, 1.08, 1.12][i] / (size.max.y - size.min.y))
      model.traverse((m) => {
        if (!m.isMesh) return
        const map = m.material.map
        fitTexture(map)
        m.castShadow = true
        m.material = new T.MeshLambertMaterial({ map })
        m.material.customProgramCacheKey = () => id
        m.material.onBeforeCompile = (s) => {
          Object.assign(s.uniforms, { clock, accent })
          const motion = [
            'float tail=smoothstep(.23,.44,abs(position.z))*(1.-smoothstep(.52,.86,position.y));transformed.y+=tail*.051*sin(3.*clock+position.z*4.);transformed.x+=.036*smoothstep(.74,.94,position.y)*sin(clock*4.+position.z*7.);',
            'float fin=smoothstep(.24,.39,abs(position.z)); transformed.y+=.065*fin*sin(clock*4.+position.z*3.);',
            'float wing=smoothstep(.26,.4,abs(position.z))*(1.-smoothstep(.35,.6,position.y)); transformed.z+=wing*position.z*.17*sin(clock*5.);',
          ][i]
          s.vertexShader =
            'uniform float clock,accent;\n' +
            s.vertexShader.replace(
              '#include <begin_vertex>',
              `#include <begin_vertex>
       float chin=smoothstep(.34,.57,position.y);
       float tilt=(.065+accent*.06)*sin(clock*1.93)*chin;
       vec2 head=position.zy-vec2(0.,.54);
       transformed.zy=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*head+vec2(0.,.54);
       ${motion}`
            )
          s.fragmentShader = s.fragmentShader
            .replace(
              '#include <map_fragment>',
              `#include <map_fragment>
       ${
         i === 0
           ? `vec3 fur=diffuseColor.rgb;
       float warm=smoothstep(.035,.16,fur.g-fur.b)*smoothstep(.08,.34,fur.r-fur.b)*smoothstep(.22,.61,fur.r);
       diffuseColor.rgb=mix(fur,vec3(.93,.95,1.)*(.25+.75*fur.r),warm*.98);`
           : ''
       }`
            )
            .replace(
              '#include <opaque_fragment>',
              `
       float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
       outgoingLight=outgoingLight*.52+diffuseColor.rgb*.61+edge*vec3(.08,.17,.2);
       #include <opaque_fragment>`
            )
        }
      })
      original.forEach((c) => (c.visible = false))
      rig.add(model)
    })
    .catch((err) => console.warn(id, err))
  return (t, active, beat) => {
    clock.value = t + i * 2.3
    accent.value = active ? 1 : 0
    rig.position.y = 0.012 + beat * 0.082
    rig.scale.y = 1 + 0.019 * sin(t * 3.28 + i) + beat * 0.046
    rig.rotation.x = 0.044 * sin(t * 2.32) - beat * 0.058
  }
}
