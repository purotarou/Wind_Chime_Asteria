import { staff } from './skyward.js'
import { fitTexture } from './device.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { T, V, sin, group as mount, rock, ball, sweep } from './art.js'
import { compass } from './regalia.js'
import { finish } from './tailor.js'
import { dusk, amber } from './skytime.js'
import model from '../assets/Ryuka.glb?url'

// Keep the baked paint readable under tree shadows. Only the sunny side
// receives the second band of light. Edge colours follow the time of day.
function silk(map, azure, expression) {
  fitTexture(map, 1536)
  const mat = new T.MeshLambertMaterial({ map })
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { azure, dusk, amber, expression })
    shader.vertexShader =
      'varying vec3 bindPoint;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n bindPoint=position;'
      )
    shader.fragmentShader =
      'uniform float azure,dusk,amber; uniform sampler2D expression; varying vec3 bindPoint;\n' +
      shader.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
    vec3 dye=diffuseColor.rgb;
    // Map the original drawn expressions onto the moving facial surface in
    // bind space. Mask out the stepped fringe, cheek locks and earrings.
    vec3 p=bindPoint;
    float jaw=mix(.026,.046,smoothstep(.812,.846,p.y));
    float cheek=smoothstep(.043,.058,p.z)*(1.-smoothstep(jaw,jaw+.0025,abs(p.x)));
    cheek*=smoothstep(.812,.827,p.y)*(1.-smoothstep(.875,.884,p.y));
    float bangs=smoothstep(.847,.855,p.y)*smoothstep(.096,.100,p.z);
    float fringe=smoothstep(.870,.875,p.y)*smoothstep(.025,.102,dye.b-dye.r)*smoothstep(.4,.62,dye.b);
    vec2 inkUv=vec2(.5+p.x/.145,.5+(p.y-.875)/.142);
    vec3 ink=texture2D(expression,inkUv).rgb;
    float paint=cheek*(1.-max(bangs,fringe));
    dye=mix(dye,ink,paint);
    float scarlet=smoothstep(.04,.17,dye.r-2.55*dye.g-.75*dye.b);
    float nightBlue=smoothstep(.012,.066,dye.b-dye.r*.92-dye.g*.43)*(1.-smoothstep(.11,.3,dye.b));
    dye=mix(dye,vec3(.04,.42,.97)*dye.r,scarlet*azure);
    dye=mix(dye,vec3(.83,.35,1.22)*dye.b,nightBlue*azure);
    diffuseColor.rgb=dye;`
        )
        .replace(
          '#include <opaque_fragment>',
          `
    float skin=max(cheek,smoothstep(.795,.824,bindPoint.y)*smoothstep(.069,.092,bindPoint.z));
    float hit=dot(reflectedLight.directDiffuse/(dye+.004),vec3(.31,.55,.14));
    float band=smoothstep(.084,.18,hit);
    vec3 key=mix(vec3(.77,.79,.97),vec3(1.16,1.09,1.01),band);
    key=mix(key,vec3(1.14,1.02,.99),.84*skin);
    key*=mix(vec3(1.),vec3(1.03,.73,.69),amber*.75);
    key*=mix(vec3(1.),vec3(.47,.57,.95),dusk);
    float rim=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    vec3 edge=mix(vec3(.66,.81,1.),vec3(1.,.65,.34),amber);
    outgoingLight=dye*key*.89+.17*outgoingLight;
    outgoingLight=mix(outgoingLight,dye*key*.98,paint);
    outgoingLight+=edge*pow(rim,4.)*(.045+.16*band)*(1.-.8*skin);
    #include <opaque_fragment>`
        )
  }
  return mat
}
function pins(head, waist) {
  const pin = mount(head, 0, 0.063, -0.087)
  pin.scale.setScalar(0.34)
  compass(pin, 0, 0, 0, 0.054, -1)
  for (const s of [-1, 1]) {
    sweep(
      pin,
      '#c47632',
      [
        [0, 0, 0],
        [s * 0.072, 0.023, 0.005],
        [s * 0.134, 0.065, 0.033],
        [s * 0.194, 0.098, 0.104],
      ],
      0.008
    )
    for (let j = 1; j <= 5; j++) {
      const x = j * 0.027
      rock(
        pin,
        j % 2 ? '#ffdb81' : '#fffbc9',
        s * x,
        x * (0.15 + 2 * x),
        x * x * 1.6 - 0.004,
        0.021,
        0.012,
        0.012
      ).rotation.z = s * 0.48
    }
  }
  sweep(
    pin,
    '#ffa951',
    [
      [0, -0.04, 0],
      [0, -0.085, 0.002],
      [0, -0.12, 0.016],
    ],
    0.004
  )
  rock(pin, '#07b8c9', 0, -0.126, 0.014, 0.014, 0.031, 0.012)
  finish(pin, false)
  const clasp = mount(waist, 0, 0.212, -0.07)
  clasp.scale.setScalar(0.42)
  ball(clasp, '#aa552e', 0, 0, 0.016, 0.057, 0.06, 0.026)
  compass(clasp, 0, 0, 0, 0.05, -1)
  for (const s of [-1, 1])
    sweep(
      clasp,
      '#ffcb66',
      [
        [0, -0.012, 0.004],
        [s * 0.061, 0.001, 0.009],
        [s * 0.1, 0.019, 0.023],
      ],
      0.006
    )
  finish(clasp, false)
}
export async function loadRyuka() {
  const { scene: group } = await new GLTFLoader(new T.LoadingManager()).loadAsync(model)
  const skin = group.getObjectByName('Ryuka')
  if (!skin?.isSkinnedMesh || skin.skeleton.bones.length !== 24) throw Error('Ryuka rig')
  const azure = { value: 0 },
    expression = { value: null }
  skin.material = silk(skin.material.map, azure, expression)
  skin.castShadow = skin.receiveShadow = true
  skin.frustumCulled = false
  const bone = (name) => skin.skeleton.getBoneByName(name)
  const waist = bone('Waist'),
    neck = bone('Head')
  pins(neck, waist)
  const size = 1.924
  group.scale.setScalar(size)
  group.position.z = -0.04 * size
  return ({ root, body, head, legs, arms }) => {
    root.add(group)
    const pitch = new T.Quaternion(),
      xAxis = V(1, 0, 0)
    let ornament
    const sides = legs.map(({ s, hip, knee, ankle }, i) => {
      const get = (n) => bone((s === 1 ? 'Left' : 'Right') + n)
      const { arm, fore, hand } = arms[i]
      const upper = get('Arm'),
        lower = get('Elbow'),
        wrist = get('Hand')
      // The source rests in an A-pose. The controller uses vertical limbs.
      const tilt = (b) =>
        new T.Quaternion().setFromAxisAngle(V(0, 0, 1), Math.atan2(b.position.x, -b.position.y))
      const a = tilt(lower),
        ai = a.clone().invert(),
        b = tilt(wrist),
        bi = b.clone().invert()
      if (s === -1) {
        const grip = new T.Group()
        grip.quaternion.copy(b)
        wrist.add(grip)
        ornament = staff(grip, 1 / size)
      }
      const thigh = get('Thigh'),
        shin = get('Knee'),
        foot = get('Boot')
      const locks = get('Ponytail'),
        scarf = get('Ribbon'),
        end = get('RibbonTip'),
        coat = get('Coat'),
        pleat = get('Pleat')
      const relax = new T.Quaternion()
      return (t, move, fly, swim, lean, phase, mode) => {
        const breeze = sin(t * 2.23 + s),
          wave = sin(t * 3.27 + s * 1.35),
          flow = move * (1 - 0.72 * swim)
        const swinging = mode === 'wave' && s < 0
        upper.quaternion
          .copy(arm.quaternion)
          .multiply(relax.setFromAxisAngle(zAxis, s * (swinging ? 0 : 0.103 * (1 - fly) * (1 - swim))))
          .multiply(ai)
        lower.quaternion.copy(a).multiply(fore.quaternion).multiply(bi)
        wrist.quaternion.copy(b).multiply(hand.quaternion).multiply(bi)
        if (mode === 'smile' && s === 1) {
          upper.rotation.set(-0.46, -0.19, 0.41)
          upper.quaternion.multiply(ai)
          lower.rotation.set(-2.08, 0.13, -0.54)
          lower.quaternion.premultiply(a).multiply(bi)
          wrist.rotation.set(-0.35, -0.06, 0.02)
          wrist.quaternion.premultiply(b).multiply(bi)
        }
        // Remove pelvis yaw and roll in the leg chain, preserving the forward lean.
        thigh.quaternion.copy(hip.quaternion)
        if (move > 0.001 && fly < 0.1 && swim < 0.1 && Math.abs(body.rotation.y) < 0.18) {
          const aligned = relax
            .copy(body.quaternion)
            .invert()
            .multiply(pitch.setFromAxisAngle(xAxis, body.rotation.x))
            .multiply(hip.quaternion)
          thigh.quaternion.slerp(aligned, move)
        }
        shin.quaternion.copy(knee.quaternion)
        foot.quaternion.copy(ankle.quaternion)
        locks.rotation.set(
          0.03 + 0.25 * flow + 0.038 * wave,
          0.31 * head.rotation.y,
          s * 0.045 * breeze + 0.19 * lean
        )
        scarf.rotation.set(
          0.13 + 0.46 * flow + 0.14 * fly + 0.07 * wave,
          0.08 * wave,
          s * 0.058 * breeze + lean * 0.42
        )
        end.rotation.set(0.035 + 0.18 * flow + 0.092 * sin(t * 3.83 + s), 0.07 * breeze, 0.075 * wave)
        coat.rotation.set(
          0.022 + 0.28 * flow + 0.115 * flow * sin(phase) * s + 0.026 * breeze,
          0.018 * wave,
          s * (0.009 + 0.033 * flow) + lean * 0.12
        )
        pleat.rotation.x = 0.81 * hip.rotation.x
        pleat.rotation.z = s * (0.064 * move + 0.023 * breeze)
      }
    })
    const zAxis = V(0, 0, 1)
    return {
      group,
      staff: ornament,
      dress(on) {
        azure.value = Number(on)
      },
      update(t, move, fly, swim, lean, phase, mode, faceMap) {
        expression.value = faceMap
        waist.position.y = 0.538 + (body.position.y - 0.895) / size
        waist.position.z = 0.04 + body.position.z / size
        waist.quaternion.copy(body.quaternion)
        neck.quaternion.copy(head.quaternion)
        for (const update of sides) update(t, move, fly, swim, lean, phase, mode)
      },
    }
  }
}
