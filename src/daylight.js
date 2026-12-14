import { V } from './art.js'

// Project the same moving cloud shapes on stone, grass, ground and canopies.
// In the foreground a soft screen of leaves opens around the traveller.
export const follow = { value: V() },
  daylightTime = { value: 0 },
  weatherWeight = { value: 1 }
const linked = new WeakSet(),
  beforeClouds = new WeakMap()
export function cloudShade(mat, cut = false) {
  if (linked.has(mat)) return mat
  linked.add(mat)
  const compile = beforeClouds.get(mat.onBeforeCompile) || mat.onBeforeCompile
  const k = mat.customProgramCacheKey()
  mat.customProgramCacheKey = () => k + 'sun' + Number(cut)
  mat.onBeforeCompile = function (s, renderer) {
    compile.call(this, s, renderer)
    Object.assign(s.uniforms, { sunTime: daylightTime, focusPoint: follow, weatherWeight })
    const opening = cut
      ? `varying vec3 shelter;
    uniform vec3 focusPoint;`
      : ''
    s.vertexShader =
      'uniform float sunTime,weatherWeight; varying float cloudEdge;' +
      opening +
      '\n' +
      s.vertexShader.replace(
        '#include <fog_vertex>',
        `
    #include <fog_vertex>
    vec4 worldP=vec4(transformed,1.);
    #ifdef USE_INSTANCING
      worldP=instanceMatrix*worldP;
    #endif
    worldP=modelMatrix*worldP;
    vec2 cloudP=worldP.xz+worldP.y*vec2(-.5,-.32)-vec2(1.5,.77)*sunTime;
    float field=sin(dot(cloudP,vec2(.121,.086)))+.58*cos(dot(cloudP,vec2(-.164,.277)))+.3*sin(dot(cloudP,vec2(.363,-.149)));
    cloudEdge=1.+weatherWeight*(.024-.235*smoothstep(.39,1.29,field));
    ${
      cut
        ? `vec3 aim=(viewMatrix*vec4(focusPoint,1.)).xyz;
    // Compare each vertex with the ray to the torso at that depth.
    shelter=vec3(mvPosition.xy-aim.xy*(mvPosition.z/min(-.01,aim.z)),mvPosition.z-aim.z);
    if(aim.z>=-.05||cameraPosition.y<0.)shelter.z=-10.;`
        : ''
    }
    `
      )
    s.fragmentShader =
      'varying float cloudEdge;' +
      opening +
      '\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
    ${
      cut
        ? `if(shelter.z>-.19){
        vec2 shape=shelter.xy*vec2(1.,.596);
        float distanceToAim=length(shape)+max(0.,.08-shelter.z)*.63;
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
        if(distanceToAim<.446+grain*.382)discard;
    }`
        : ''
    }
    outgoingLight*=mix(vec3(.88,.947,1.07),vec3(1.),smoothstep(.76,1.,cloudEdge))*cloudEdge;
    #include <opaque_fragment>
    `
      )
  }
  beforeClouds.set(mat.onBeforeCompile, compile)
  return mat
}
